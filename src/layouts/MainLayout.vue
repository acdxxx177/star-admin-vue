<template>
  <div class="min-h-screen bg-background">
    <header class="border-b bg-card">
      <div class="container flex h-16 items-center px-4">
        <div class="font-bold">Star Admin</div>
        <nav class="ml-auto flex items-center space-x-4">
          <template v-if="authStore.state.isAuthenticated">
            <span class="text-sm text-muted-foreground">
              {{ authStore.state.user?.name }}
            </span>
          </template>
        </nav>
      </div>
    </header>

    <main class="container px-4 py-6">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/app/auth/store/auth'

const authStore = useAuthStore()
</script>
