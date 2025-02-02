<!-- 页面标签栏组件 -->
<script setup lang="ts">
import { watch } from 'vue'
import { useRoute, useRouter, type RouteLocationNormalizedLoadedGeneric } from 'vue-router'
import { Button } from '@/core/shared/components/ui/button'
import { Separator } from '@/core/shared/components/ui/separator'
import { X } from 'lucide-vue-next'
import { useLayoutStore } from '../store/layout'

const route = useRoute()
const router = useRouter()
// 使用布局Store
const layoutStore = useLayoutStore()

// 打开的标签页
const tabs = layoutStore.tabsPage

// 添加新标签
const addTab = (route: RouteLocationNormalizedLoadedGeneric) => {
  const { path, meta, name } = route
  // 添加到Store中
  layoutStore.addTabPage({ path, title: meta.title || '', name: name as string })
}

// 关闭标签
const closeTab = (targetPath: string, event?: Event) => {
  // 阻止事件冒泡，避免触发标签切换
  if (event) {
    event.stopPropagation()
  }

  const index = tabs.findIndex(tab => tab.path === targetPath)
  if (index === -1) return

  // 如果关闭的是当前页面，需要跳转到其他页面
  if (targetPath === route.path) {
    // 优先跳转到右侧标签，如果没有则跳转到左侧标签
    const nextTab = tabs[index + 1] || tabs[index - 1]
    if (nextTab) {
      router.push(nextTab.path)
    } else {
      // 如果没有其他标签，跳转到首页
      router.push('/dashboard')
    }
  }

  // 移除标签
  tabs.splice(index, 1)
}

// 切换到指定标签
const switchTab = (path: string) => {
  router.push(path)
}

// 监听路由变化，添加新标签
watch(
  () => route.path,
  () => {
    if (route.meta.title) {
      addTab(route)
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="border-b px-4 py-2 flex items-center overflow-x-auto">
    <div class="flex items-center space-x-2">
      <template v-for="(tab, index) in tabs" :key="tab.path">
        <!-- 添加分隔符 -->
        <Separator v-if="index > 0" orientation="vertical" class="h-4" />

        <div class="flex items-center">
          <Button :variant="route.path === tab.path ? 'default' : 'ghost'" class="h-8 whitespace-nowrap"
            @click="switchTab(tab.path)">
            {{ tab.title }}
          </Button>

          <!-- 关闭按钮 -->
          <button v-if="tabs.length > 1" class="ml-1 p-1 rounded-sm hover:bg-muted/50 focus:outline-none"
            @click="closeTab(tab.path, $event)" title="关闭标签页">
            <X class="h-4 w-4 hover:text-destructive" />
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
/* 隐藏滚动条但保持功能 */
::-webkit-scrollbar {
  display: none;
}
</style>
