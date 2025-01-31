<template>
  <div
    class="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
    <div class="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
      <div class="absolute inset-0 bg-zinc-900" />
      <div class="relative z-20 flex items-center text-lg font-medium">
        <img src="/vite.svg" alt="Logo" class="mr-2 h-6 w-6" />
        Star Admin
      </div>
      <div class="relative z-20 mt-auto">
        <blockquote class="space-y-2">
          <p class="text-lg">
            "This admin dashboard has saved me countless hours of work and helped me deliver stunning designs to my
            clients
            faster than ever before."
          </p>
          <footer class="text-sm">Sofia Davis</footer>
        </blockquote>
      </div>
    </div>
    <div class="lg:p-8">
      <div class="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div class="flex flex-col space-y-2 text-center">
          <h1 class="text-2xl font-semibold tracking-tight">创建账号</h1>
          <p class="text-sm text-muted-foreground">请填写以下信息完成注册</p>
        </div>
        <RegisterForm />
        <p class="px-8 text-center text-sm text-muted-foreground">
          已有账号？
          <router-link to="/auth/login" class="underline underline-offset-4 hover:text-primary">
            立即登录
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import RegisterForm from '../components/RegisterForm.vue'
</script>
