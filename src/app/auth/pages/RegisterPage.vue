<template>
  <Background>
    <template #title>
      账号注册
    </template>
    <template #description>
      请填写以下信息,我们将为你创建一个新账号
    </template>
    <RegisterForm />
    <p class="px-8 text-center text-sm text-muted-foreground">
      已有账号？
      <router-link to="/auth/login" class="underline underline-offset-4 hover:text-primary">
        立即登录
      </router-link>
    </p>
  </Background>
</template>

<script setup lang="ts">
import Background from '../components/Background.vue'
import RegisterForm from '../components/RegisterForm.vue'
</script>
