<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          登录账户
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          欢迎回来
        </p>
      </div>

      <div class="mt-8 bg-white py-8 px-4 shadow-md rounded-lg sm:px-10">
        <LoginForm />
        <p class="px-8 py-4 text-center text-sm text-muted-foreground">
          没有账号？
          <router-link to="/auth/register" class="underline underline-offset-4 hover:text-primary">
            前往注册
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LoginForm from '../components/LoginForm.vue'
</script>
