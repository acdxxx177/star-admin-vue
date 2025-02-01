<template>
  <form @submit="onSubmit" class="space-y-6">
    <div class="space-y-2">
      <Label for="email">用户名</Label>
      <div name="email">
        <Input v-model="username" v-bind="usernameAttrs" id="username" name="username" placeholder="请输入用户名"
          :class="{ 'border-red-500': errors.username }" />
      </div>
      <p v-if="errors.username" class="text-sm text-red-500">
        {{ errors.username }}
      </p>
    </div>

    <div class="space-y-2">
      <Label for="password">密码</Label>
      <div name="password">
        <Input v-model="password" v-bind="passwordAttrs" type="password" id="password" name="password"
          placeholder="请输入密码" :class="{ 'border-red-500': errors.password }" />
      </div>
      <p v-if="errors.password" class="text-sm text-red-500">
        {{ errors.password }}
      </p>
    </div>

    <Button type="submit" class="w-full" :disabled="isSubmitting" :loading="isSubmitting">
      {{ isSubmitting ? '登录中...' : '登录' }}
    </Button>

    <p v-if="error" class="text-sm text-center text-red-500">
      {{ error }}
    </p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod';
import { Button } from '@/core/shared/components/ui/button'
import { Input } from '@/core/shared/components/ui/input'
import { Label } from '@/core/shared/components/ui/label'
import { loginSchema } from '../domain/validation'
import { useAuthStore } from '../store/auth'
import type { LoginFormData } from '../domain/validation'

const authStore = useAuthStore()
const error = ref<string | null>(null)


const { errors, handleSubmit, defineField, isSubmitting } = useForm<LoginFormData>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    username: 'test6',
    password: '123456Abc!',
  }
})

const onSubmit = handleSubmit(async (values: LoginFormData) => {
  try {
    error.value = null
    await authStore.login(values)
  } catch (err) {
    error.value = err instanceof Error ? err.message : '登录失败，请重试'
  }
})

const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')
</script>
