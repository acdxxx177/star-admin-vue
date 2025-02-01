<!-- 顶部标题栏组件 -->
<script setup lang="ts">
import { Button } from '@/core/shared/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/core/shared/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/core/shared/components/ui/dropdown-menu'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator
} from '@/core/shared/components/ui/breadcrumb'
import {
  Bell,
  Settings,
  LogOut,
  User,
  Moon,
  Sun,
  Menu,
  Home
} from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/core/shared/components/ui/toast/use-toast'
import { useLayoutStore } from '@/store/layout'

const router = useRouter()
const route = useRoute()
const { toast } = useToast()
const layoutStore = useLayoutStore()
const isDark = ref(false)

// 切换主题
const toggleTheme = () => {
  isDark.value = !isDark.value
  // 这里添加切换主题的具体实现
}

// 模拟注销
const handleLogout = () => {
  toast({
    title: "注销成功",
    description: "您已安全退出系统",
  })
  router.push('/auth/login')
}

// 模拟用户数据
const user = {
  name: '管理员',
  email: 'admin@example.com',
  avatar: ''
}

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

        <!-- 主题切换按钮 -->
        <Button variant="ghost" size="icon" @click="toggleTheme">
          <Sun v-if="isDark" class="h-5 w-5" />
          <Moon v-else class="h-5 w-5" />
        </Button>

        <!-- 用户菜单 -->
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Avatar class="cursor-pointer">
              <AvatarImage :src="user.avatar" alt="用户头像" />
              <AvatarFallback>{{ user.name.charAt(0) }}</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent class="w-56">
            <DropdownMenuLabel>
              <div class="flex flex-col space-y-1">
                <p class="text-sm font-medium leading-none">{{ user.name }}</p>
                <p class="text-xs leading-none text-muted-foreground">
                  {{ user.email }}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="router.push('/settings/profile')">
              <User class="mr-2 h-4 w-4" />
              <span>个人信息</span>
            </DropdownMenuItem>
            <DropdownMenuItem @click="router.push('/settings')">
              <Settings class="mr-2 h-4 w-4" />
              <span>系统设置</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="handleLogout">
              <LogOut class="mr-2 h-4 w-4" />
              <span>退出登录</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  </header>
</template>
