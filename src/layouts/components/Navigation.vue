<!-- 导航菜单组件 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLayoutStore } from '@/store/layout'
import { Sheet, SheetContent } from '@/core/shared/components/ui/sheet'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/core/shared/components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/core/shared/components/ui/dropdown-menu'
import { useMediaQuery } from '@vueuse/core'
import { useRoute, useRouter } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { ChevronDown, ChevronRight } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const layoutStore = useLayoutStore()

// 响应式检测是否为移动设备
const isMobile = useMediaQuery('(max-width: 768px)')

// 存储展开的菜单项
const openItems = ref<string[]>([])

// 添加或移除展开的菜单项
const toggleMenuItem = (path: string, forceOpen = false) => {
  if (layoutStore.isTransitioning) return

  const index = openItems.value.indexOf(path)
  if (index === -1 && (forceOpen || !openItems.value.includes(path))) {
    openItems.value.push(path)
  } else if (!forceOpen) {
    openItems.value.splice(index, 1)
  }
}

interface NavItem {
  title: string
  icon?: any
  path: string
  children?: NavItem[]
}

// 从路由配置生成导航菜单
const navItems = computed(() => {
  // 获取需要认证的路由
  const authenticatedRoutes = router.options.routes.find(
    route => route.path === '/' && route.meta?.requiresAuth
  )

  if (!authenticatedRoutes?.children) return []

  // 过滤并排序导航项
  return filterAndSortNavItems(authenticatedRoutes.children)
})

// 过滤和排序导航项
const filterAndSortNavItems = (routes: RouteRecordRaw[]): NavItem[] => {
  return routes
    .filter(route => route.meta?.nav) // 只显示设置了nav的路由
    .sort((a, b) => Number(a.meta?.order || 0) - Number(b.meta?.order || 0)) // 按order排序
    .map(route => ({
      title: route.meta?.title as string,
      icon: route.meta?.icon,
      path: route.path,
      children: route.children
        ? filterAndSortNavItems(route.children)
        : undefined
    }))
}

// 判断路由是否激活
const isRouteActive = (path: string) => {
  const fullPath = path.startsWith('/') ? path : `/${path}`
  return route.path.startsWith(fullPath)
}

// 处理菜单项点击
const handleMenuItemClick = (item: NavItem) => {
  if (!item.children?.length) {
    navigateTo(item.path)
  }
}

// 导航到指定路由
const navigateTo = (path: string) => {
  // 如果路径不是以/开头，添加/
  const fullPath = path.startsWith('/') ? path : `/${path}`
  router.push(fullPath)
  if (isMobile.value) {
    layoutStore.closeMobileNav()
  }
}
</script>

<template>
  <!-- 移动端导航 -->
  <Sheet v-if="isMobile" v-model:open="layoutStore.isMobileNavOpen">
    <SheetContent side="left" class="w-64 p-0">
      <nav class="flex flex-col h-full">
        <div class="p-4 text-xl font-semibold">Star Admin</div>
        <div class="flex-1 overflow-auto">
          <template v-for="item in navItems" :key="item.path">
            <!-- 带子菜单的项目 -->
            <Collapsible v-if="item.children?.length" :value="openItems" @update:value="toggleMenuItem(item.path)">
              <CollapsibleTrigger class="flex items-center w-full px-4 py-2 cursor-pointer hover:bg-secondary"
                :class="{ 'bg-secondary': isRouteActive(item.path) }">
                <component v-if="item.icon" :is="item.icon" class="h-5 w-5 mr-2" />
                <span class="flex-1">{{ item.title }}</span>
                <ChevronDown class="h-4 w-4 transition-transform duration-200"
                  :class="{ 'rotate-180': openItems.includes(item.path) }" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div v-for="child in item.children" :key="child.path"
                  class="flex items-center pl-8 pr-4 py-2 cursor-pointer hover:bg-secondary"
                  :class="{ 'bg-secondary': isRouteActive(child.path) }"
                  @click="navigateTo(item.path + '/' + child.path)">
                  <component v-if="child.icon" :is="child.icon" class="h-4 w-4 mr-2" />
                  <span>{{ child.title }}</span>
                </div>
              </CollapsibleContent>
            </Collapsible>

            <!-- 无子菜单的项目 -->
            <div v-else class="flex items-center px-4 py-2 cursor-pointer hover:bg-secondary"
              :class="{ 'bg-secondary': isRouteActive(item.path) }" @click="handleMenuItemClick(item)">
              <component v-if="item.icon" :is="item.icon" class="h-5 w-5 mr-2" />
              <span>{{ item.title }}</span>
            </div>
          </template>
        </div>
      </nav>
    </SheetContent>
  </Sheet>

  <!-- 桌面端导航 -->
  <nav v-else class="hidden md:flex flex-col h-full border-r transition-all duration-300 bg-background"
    :class="[layoutStore.isSidebarCollapsed ? 'w-16' : 'w-64']">
    <div class="p-4 flex items-center" :class="{ 'justify-center': layoutStore.isSidebarCollapsed }">
      <span v-if="!layoutStore.isSidebarCollapsed" class="text-xl font-semibold">
        Star Admin
      </span>
    </div>

    <div class="flex-1 overflow-auto">
      <template v-for="item in navItems" :key="item.path">
        <!-- 带子菜单的项目 -->
        <template v-if="item.children?.length">
          <!-- 展开状态显示Collapsible -->
          <Collapsible v-if="!layoutStore.isSidebarCollapsed" :value="openItems"
            @update:value="toggleMenuItem(item.path)">
            <CollapsibleTrigger class="flex items-center w-full px-4 py-2 cursor-pointer hover:bg-secondary"
              :class="{ 'bg-secondary': isRouteActive(item.path) }">
              <component v-if="item.icon" :is="item.icon" class="h-5 w-5 mr-2" />
              <span class="flex-1">{{ item.title }}</span>
              <ChevronDown class="h-4 w-4 transition-transform duration-200"
                :class="{ 'rotate-180': openItems.includes(item.path) }" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div v-for="child in item.children" :key="child.path"
                class="flex items-center pl-8 pr-4 py-2 cursor-pointer hover:bg-secondary"
                :class="{ 'bg-secondary': isRouteActive(child.path) }"
                @click="navigateTo(item.path + '/' + child.path)">
                <component v-if="child.icon" :is="child.icon" class="h-4 w-4 mr-2" />
                <span>{{ child.title }}</span>
              </div>
            </CollapsibleContent>
          </Collapsible>
          <!-- 折叠状态显示DropdownMenu -->
          <DropdownMenu v-else>
            <DropdownMenuTrigger
              class="flex items-center justify-center w-full px-4 py-2 cursor-pointer hover:bg-secondary"
              :class="{ 'bg-secondary': isRouteActive(item.path) }">
              <component v-if="item.icon" :is="item.icon" class="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" class="w-48">
              <DropdownMenuItem v-for="child in item.children" :key="child.path"
                @click="navigateTo(item.path + '/' + child.path)">
                <component v-if="child.icon" :is="child.icon" class="h-4 w-4 mr-2" />
                {{ child.title }}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </template>

        <!-- 无子菜单的项目 -->
        <div v-else class="flex items-center px-4 py-2 cursor-pointer hover:bg-secondary" :class="[
          { 'bg-secondary': isRouteActive(item.path) },
          { 'justify-center': layoutStore.isSidebarCollapsed }
        ]" @click="handleMenuItemClick(item)">
          <component v-if="item.icon" :is="item.icon" class="h-5 w-5" />
          <span v-if="!layoutStore.isSidebarCollapsed" class="ml-2">
            {{ item.title }}
          </span>
        </div>
      </template>
    </div>
  </nav>
</template>

<style scoped>
.rotate-180 {
  transform: rotate(180deg);
}
</style>
