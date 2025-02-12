<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button variant="link">删除</Button>
    </PopoverTrigger>
    <PopoverContent class="w-60">
      <div class="flex flex-col justify-start">
        <h2 class="font-bold">删除</h2>
        <span class="ml-0.5 my-1.5">确定删除该行吗!!!</span>
        <div class="flex justify-end">
          <PopoverClose as-child>
            <Button variant="ghost" size="sm">取消</Button>
          </PopoverClose>
          <Button size="sm" variant="destructive" @Click="handleDelete" :disable="loading">
            <Loader2 v-if="loading" />{{ loading ? '删除中...' : '删除' }}
          </Button>
        </div>
      </div>
      <PopoverArrow class="fill-secondary" />
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts" generic="T">
import { ref } from 'vue'
import { Button } from '@/core/shared/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/core/shared/components/ui/popover'
import { PopoverClose, PopoverArrow } from 'radix-vue'
import { Loader2 } from 'lucide-vue-next'

const open = ref(false)

const loading = ref(false)

const props = defineProps<{
  row: T
}>()

const emit = defineEmits<{
  (e: 'delete', row: T, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void): void
}>()

const handleDelete = async () => {
  try {
    await new Promise((resolve, reject) => {
      emit('delete', props.row, resolve, reject)
    })
    loading.value = true
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
    open.value = false
  }
}
</script>
