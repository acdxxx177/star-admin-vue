<!-- 用户头像下拉菜单组件 -->
<template>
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
</template>

<script setup lang="ts">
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
  Settings,
  LogOut,
  User,
} from 'lucide-vue-next'
import { useAuthStore } from '@/app/auth/store/auth'
import { useRouter } from 'vue-router'
const router = useRouter()
const { logout, state } = useAuthStore()

// 注销
const handleLogout = () => {
  logout()
}

// 用户数据
const user = {
  name: state.user?.name || '无名',
  email: state.user?.email || '无邮箱',
  avatar: state.user?.avatar || ''
}
</script>
