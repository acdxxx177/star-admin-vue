<!-- 顶部标题栏组件 -->
<script setup lang="ts">
import { Button } from '@/core/shared/components/ui/button'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator
} from '@/core/shared/components/ui/breadcrumb'
import UserMenu from './UserMenu.vue'
import {
  Bell,
  Moon,
  Sun,
  Menu,
  Home
} from 'lucide-vue-next'
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useLayoutStore } from '../store/layout'
import { useDark, useToggle } from '@vueuse/core'
import { ThemePopover } from '@/core/shared/components/layout/themes/index'

const router = useRouter()
const route = useRoute()
const layoutStore = useLayoutStore()
const isDark = useDark()

// 切换主题
const toggleDarkMode = () => {
  layoutStore.toggleDarkMode()
  // 这里添加切换主题的具体实现
  useToggle(isDark)()
}

// 主题选择
const theme = computed({
  get: () => layoutStore.theme,
  set: (value) => layoutStore.setTheme(value)
})

// 圆角选择
const radius = computed({
  get: () => layoutStore.radius,
  set: (value) => layoutStore.setRadius(value)
})

// 生成面包屑
const breadcrumbs = computed(() => {
  return route.matched.map(route => ({
    title: route.meta.title as string || route.name as string,
    path: route.path
  })).filter(item => item.title)
})
</script>

<template>
  <header class="h-16 border-b px-4">
    <div class="h-full flex items-center justify-between">
      <!-- 左侧区域: 切换按钮、标题和面包屑 -->
      <div class="flex items-center space-x-4">
        <!-- 侧边栏切换按钮 -->
        <Button variant="ghost" size="icon" class="md:hidden" @click="layoutStore.toggleMobileNav">
          <Menu class="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" class="hidden md:inline-flex" @click="layoutStore.toggleSidebar">
          <Menu class="h-5 w-5" />
        </Button>

        <!-- 面包屑导航 -->
        <Breadcrumb v-if="breadcrumbs.length > 0">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink @click="router.push('/')">
                <Home class="h-4 w-4" />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <template v-for="(item, index) in breadcrumbs" :key="item.path">
              <BreadcrumbItem>
                <BreadcrumbLink @click="router.push(item.path)"
                  :class="{ 'font-medium': index === breadcrumbs.length - 1 }">
                  {{ item.title }}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator v-if="index < breadcrumbs.length - 1" />
            </template>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <!-- 右侧区域：功能按钮和用户菜单 -->
      <div class="flex items-center space-x-2">
        <!-- 通知按钮 -->
        <Button variant="ghost" size="icon">
          <Bell class="h-5 w-5" />
        </Button>
        <!-- 主题选择 -->
        <ThemePopover v-model:theme="theme" v-model:radius="radius" />

        <!-- 暗黑模式切换按钮 -->
        <Button variant="ghost" size="icon" @click="toggleDarkMode">
          <Sun v-if="layoutStore.isDarkMode" class="h-5 w-5" />
          <Moon v-else class="h-5 w-5" />
        </Button>

        <UserMenu></UserMenu>

      </div>
    </div>
  </header>
</template>
