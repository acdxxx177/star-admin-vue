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
  <div class="h-screen flex">
    <!-- 导航菜单 -->
    <Navigation />

    <!-- 主内容区域 -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- 顶部标题栏 -->
      <Header />

      <!-- 页面标签栏 -->
      <PageTabs />

      <!-- 内容区域 -->
      <main class="flex-1 overflow-auto p-4">
        <!-- 路由页面内容 -->
        <div class="h-full">
          <router-view v-slot="{ Component }">
            <transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0"
              enter-to-class="opacity-100" leave-active-class="transition-opacity duration-200"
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
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  @apply bg-secondary rounded;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-secondary/80;
}
</style>
