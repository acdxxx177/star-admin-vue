<!-- 用户头像下拉菜单组件 -->
<template>
  <DropdownMenu>
    <DropdownMenuTrigger class="focus:outline-none">
      <div class="flex items-center gap-2">
        <Avatar class="h-8 w-8">
          <AvatarImage :src="user?.avatar" />
          <AvatarFallback>
            {{ user?.name?.[0]?.toUpperCase() ?? 'U' }}
          </AvatarFallback>
        </Avatar>
        <span class="hidden text-sm font-medium md:block">
          {{ user?.name }}
        </span>
      </div>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-56">
      <DropdownMenuLabel>我的账户</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <User class="mr-2 h-4 w-4" />
        <span>个人信息</span>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Settings class="mr-2 h-4 w-4" />
        <span>设置</span>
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
import { computed } from 'vue'
import { User, Settings, LogOut } from 'lucide-vue-next'
import { useAuthStore } from '@/app/auth/store/auth'
import { useToast } from '@/core/shared/components/ui/toast'

const authStore = useAuthStore()
const { toast } = useToast()
const user = computed(() => authStore.state.user)

const handleLogout = async () => {
  try {
    await authStore.logout()
    toast({
      title: '退出成功',
      description: '已安全退出系统',
    })
  } catch (error) {
    toast({
      variant: 'destructive',
      title: '退出失败',
      description: '请稍后重试',
    })
  }
}
</script>
