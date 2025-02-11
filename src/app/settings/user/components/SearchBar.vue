<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@/core/shared/components/ui/input';
import { Button } from '@/core/shared/components/ui/button';
import { Search } from 'lucide-vue-next'

const keyword = ref('')

const emit = defineEmits(['search'])

const handleSearch = () => {
  emit('search', keyword.value)
}
</script>

<template>
  <form @submit.prevent="handleSearch">
    <div class="relative flex w-full my-1.5 items-center gap-1.5">
      <Input v-model="keyword" placeholder="搜索...." class="pl-10" />
      <span class="absolute start-0 inset-y-0 flex items-center justify-center px-2">
        <Search class="size-6 text-muted-foreground" />
      </span>
      <Button type="submit">
        搜索
      </Button>
    </div>
  </form>
</template>
