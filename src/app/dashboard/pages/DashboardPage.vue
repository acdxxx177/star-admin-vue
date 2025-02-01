<!-- 仪表盘页面 -->
<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardContent } from '@/core/shared/components/ui/card'
import { ref } from 'vue'

// 设置组件名称以支持keep-alive
defineOptions({
  name: 'DashboardPage'
})

// 模拟仪表盘数据
const stats = ref([
  {
    title: '总用户数',
    value: '1,234',
    change: '+12%',
    changeType: 'increase'
  },
  {
    title: '今日活跃',
    value: '321',
    change: '+5%',
    changeType: 'increase'
  },
  {
    title: '本月收入',
    value: '¥45,678',
    change: '-2%',
    changeType: 'decrease'
  },
  {
    title: '待处理工单',
    value: '15',
    change: '-30%',
    changeType: 'decrease'
  }
])
</script>

<template>
  <!-- 添加一个根div来包裹所有内容 -->
  <div class="dashboard-page">
    <!-- 统计卡片 -->
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card v-for="stat in stats" :key="stat.title">
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">
            {{ stat.title }}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ stat.value }}</div>
          <p class="text-xs" :class="{
            'text-emerald-600': stat.changeType === 'increase',
            'text-red-600': stat.changeType === 'decrease'
          }">
            {{ stat.change }} 相比上期
          </p>
        </CardContent>
      </Card>
    </div>

    <!-- 图表区域示例 -->
    <div class="grid gap-4 md:grid-cols-2 mt-4">
      <Card class="col-span-1">
        <CardHeader>
          <CardTitle>收入趋势</CardTitle>
        </CardHeader>
        <CardContent class="h-[200px] flex items-center justify-center bg-muted/10">
          图表区域 1
        </CardContent>
      </Card>
      <Card class="col-span-1">
        <CardHeader>
          <CardTitle>用户增长</CardTitle>
        </CardHeader>
        <CardContent class="h-[200px] flex items-center justify-center bg-muted/10">
          图表区域 2
        </CardContent>
      </Card>
    </div>
  </div>
</template>
