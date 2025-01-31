<template>
  <Background>
    <template #title>
      登录账户
    </template>
    <template #description>
      欢迎回来
    </template>
    <LoginForm />
    <p class="px-8 py-4 text-center text-sm text-muted-foreground">
      没有账号？
      <router-link to="/auth/register" class="underline underline-offset-4 hover:text-primary">
        前往注册
      </router-link>
    </p>
  </Background>
</template>

<script setup lang="ts">
import Background from '../components/Background.vue'
import LoginForm from '../components/LoginForm.vue'
</script>
