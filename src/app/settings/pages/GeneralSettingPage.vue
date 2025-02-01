<template>
  <div>
    <div class="mb-6 flex items-center justify-between">
      <h1 class="text-2xl font-semibold">基本设置</h1>
    </div>

    <!-- 临时占位内容 -->
    <div class="rounded-lg border bg-card p-6 text-card-foreground">
      <div class="space-y-6">
        <div class="space-y-2">
          <h2 class="text-lg font-medium">站点信息</h2>
          <p class="text-sm text-muted-foreground">设置站点的基本信息</p>
        </div>

        <div class="space-y-4">
          <div class="grid gap-2">
            <Label>站点名称</Label>
            <Input placeholder="输入站点名称" />
          </div>

          <div class="grid gap-2">
            <Label>站点描述</Label>
            <Input placeholder="输入站点描述" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Label } from '@/core/shared/components/ui/label'
import { Input } from '@/core/shared/components/ui/input'
</script>
