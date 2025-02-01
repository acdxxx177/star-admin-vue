<template>
  <div class="p-8">
    <div class="mb-8">
      <h1 class="text-2xl font-bold">仪表板</h1>
      <p class="text-gray-600">欢迎回来, {{ username }}</p>
    </div>

    <div class="flex justify-end">
      <Button variant="outline" @click="handleLogout">
        退出登录
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Button } from '@/core/shared/components/ui/button'
import { useAuthStore } from '@/app/auth/store/auth'

const authStore = useAuthStore()

const username = computed(() => {
  return authStore.state.user?.name || '用户'
})

const handleLogout = () => {
  authStore.logout()
}
</script>
