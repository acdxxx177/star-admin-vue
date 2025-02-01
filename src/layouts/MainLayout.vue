<!-- 主布局组件 -->
<script setup lang="ts">
import Navigation from './components/Navigation.vue'
import Header from './components/Header.vue'
import PageTabs from './components/PageTabs.vue'
import { useLayoutStore } from '@/store/layout'
import { watch, computed } from 'vue'
import { useRoute } from 'vue-router'

const layoutStore = useLayoutStore()
const route = useRoute()

// 路由变化时关闭移动端导航
watch(
  () => route.path,
  () => {
    layoutStore.closeMobileNav()
  }
)

// 需要缓存的组件名称列表
const cachedViews = computed(() => {
  return route.matched
    .filter(item => item.components?.default != null)
    .map(item => (item.components?.default as any).name)
    .filter(Boolean)
})
</script>

<template>
  <div class="relative flex h-screen bg-background text-foreground">
    <!-- 导航菜单 -->
    <Navigation class="shrink-0" />

    <!-- 主内容区域 -->
    <div class="flex-1 flex flex-col min-w-0 relative">
      <!-- 顶部标题栏 -->
      <Header class="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" />

      <!-- 页面标签栏 -->
      <PageTabs
        class="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" />

      <!-- 内容区域 -->
      <main class="flex-1 overflow-auto">
        <div class="container mx-auto p-4 lg:p-6 h-full">
          <!-- 路由页面内容 -->
          <router-view v-slot="{ Component }">
            <transition enter-active-class="will-change-opacity duration-200 ease-out" enter-from-class="opacity-0"
              enter-to-class="opacity-100" leave-active-class="will-change-opacity duration-150 ease-in"
              leave-from-class="opacity-100" leave-to-class="opacity-0">
              <keep-alive :include="cachedViews">
                <component :is="Component" />
              </keep-alive>
            </transition>
          </router-view>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@reference "../styles/index.css";

/* 自定义滚动条样式 */
main::-webkit-scrollbar {
  @apply w-2;
}

main::-webkit-scrollbar-track {
  @apply bg-transparent;
}

main::-webkit-scrollbar-thumb {
  @apply bg-muted rounded-full border-4 border-solid border-transparent bg-clip-padding;
}

main::-webkit-scrollbar-thumb:hover {
  @apply bg-muted-foreground/50;
}

/* Firefox 滚动条样式 */
main {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted)) transparent;
}

/* 内容区域渐变阴影 */
main::before {
  content: '';
  @apply absolute top-0 left-0 right-0 h-4 z-10 pointer-events-none;
  background: linear-gradient(to bottom,
      hsl(var(--background)) 0%,
      transparent 100%);
}

main::after {
  content: '';
  @apply absolute bottom-0 left-0 right-0 h-4 z-10 pointer-events-none;
  background: linear-gradient(to top,
      hsl(var(--background)) 0%,
      transparent 100%);
}
</style>
