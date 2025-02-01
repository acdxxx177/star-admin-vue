<template>
  <Background>
    <template #title>
      激活账户
    </template>
    <template #description>
      请输入您的激活码
    </template>
    <div class="space-y-10 flex flex-col items-center">
      <PinInput id="activate-code" type="number" placeholder="○" otp v-model="pinValues" @complete="handleSubmit">
        <PinInputGroup>
          <PinInputInput v-for="(id, index) in 5" :key="id" :index="index" />
        </PinInputGroup>
      </PinInput>
    </div>
    <p v-if="error" class="text-sm text-center text-red-500">
      {{ error }}
    </p>
  </Background>
</template>

<script setup lang="ts">
import Background from '../components/Background.vue'
import { ref } from 'vue'
import {
  PinInput,
  PinInputGroup,
  PinInputInput,
} from '@/core/shared/components/ui/pin-input'
import { useAuthStore } from '../store/auth'
import type { ActivateCredentials } from '../domain/types'

const authStore = useAuthStore()

const props = defineProps<{ id: string }>()

// 状态管理
const pinValues = ref<string[]>([])
const isSubmitting = ref(false)
const error = ref<string | null>(null)

// 处理表单提交
const handleSubmit = (e: string[]) => {

  isSubmitting.value = true

  // 拼接激活凭证
  const credentials: ActivateCredentials = {
    userId: props.id,
    code: e.join(''),
  }

  // 调用激活API
  authStore.activate(credentials).catch((e) => {
    error.value = e.message || '激活失败，请重试'
    pinValues.value = [] // 清空输入
    isSubmitting.value = false
  })

}
</script>
