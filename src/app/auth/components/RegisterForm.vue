<template>
  <form @submit="onSubmit" class="space-y-6">
    <div class="space-y-2">
      <Label for="username">用户名</Label>
      <div name="username">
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

    <div class="space-y-2">
      <Label for="confirmPassword">确认密码</Label>
      <div name="confirmPassword">
        <Input v-model="confirmPassword" v-bind="confirmPasswordAttrs" type="password" id="confirmPassword"
          name="confirmPassword" placeholder="请再次输入密码" :class="{ 'border-red-500': errors.confirmPassword }" />
      </div>
      <p v-if="errors.confirmPassword" class="text-sm text-red-500">
        {{ errors.confirmPassword }}
      </p>
    </div>

    <div class="space-y-2">
      <Label for="email">邮箱</Label>
      <div name="email">
        <Input v-model="email" v-bind="emailAttrs" type="email" id="email" name="email" placeholder="请输入邮箱"
          :class="{ 'border-red-500': errors.email }" />
      </div>
      <p v-if="errors.email" class="text-sm text-red-500">
        {{ errors.email }}
      </p>
    </div>

    <div class="space-y-2">
      <Label for="phone">手机号</Label>
      <div name="phone">
        <Input v-model="phone" v-bind="phoneAttrs" type="tel" id="phone" name="phone" placeholder="请输入手机号"
          :class="{ 'border-red-500': errors.phone }" />
      </div>
      <p v-if="errors.phone" class="text-sm text-red-500">
        {{ errors.phone }}
      </p>
    </div>

    <div class="space-y-2">
      <Label for="name">姓名</Label>
      <div name="name">
        <Input v-model="name" v-bind="nameAttrs" id="name" name="name" placeholder="请输入姓名"
          :class="{ 'border-red-500': errors.name }" />
      </div>
      <p v-if="errors.name" class="text-sm text-red-500">
        {{ errors.name }}
      </p>
    </div>

    <Button type="submit" class="w-full" :disabled="isSubmitting" :loading="isSubmitting">
      {{ isSubmitting ? '注册中...' : '注册' }}
    </Button>

    <p v-if="error" class="text-sm text-center text-red-500">
      {{ error }}
    </p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Button } from '@/core/shared/components/ui/button'
import { Input } from '@/core/shared/components/ui/input'
import { Label } from '@/core/shared/components/ui/label'
import { registerSchema } from '../domain/validation'
import { useAuthStore } from '../store/auth'
import type { RegisterFormData } from '../domain/validation'

const authStore = useAuthStore()
const error = ref<string | null>(null)

const { errors, handleSubmit, defineField, isSubmitting } = useForm<RegisterFormData>({
  validationSchema: toTypedSchema(registerSchema),
})

const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')
const [email, emailAttrs] = defineField('email')
const [phone, phoneAttrs] = defineField('phone')
const [name, nameAttrs] = defineField('name')

const onSubmit = handleSubmit(async (values: RegisterFormData) => {
  try {
    error.value = null
    // 解构出需要的字段，排除 confirmPassword
    const { confirmPassword: _, ...registerData } = values
    await authStore.register(registerData)
  } catch (err) {
    error.value = err instanceof Error ? err.message : '注册失败，请重试'
  }
})
</script>
