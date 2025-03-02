<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button class="w-9 h-9" variant="ghost" size="icon">
        <Paintbrush class="w-4 h-4" />
      </Button>
    </PopoverTrigger>
    <PopoverContent :side-offset="8" align="end" class="w-96">
      <ThemeCustomizer :all-colors="allColors" :theme="theme" :radius="radius" @update:theme="updateTheme"
        @update:radius="updateRadius" />
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import type { Theme } from './type/themes'
import { Button } from '@/core/shared/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/core/shared/components/ui/popover'
import { Paintbrush } from 'lucide-vue-next'
import { onMounted } from 'vue'
import ThemeCustomizer from './ThemeCustomizer.vue'
import { allColors } from './data'

const { theme = 'zinc', radius = 0.5 } = defineProps<{
  theme: Theme['name'],
  radius: number
}>()

const emit = defineEmits<{
  (e: 'update:theme', theme: Theme['name']): void
  (e: 'update:radius', radius: number): void
}>()

// Whenever the component is mounted, update the document class list
onMounted(() => {
  document.documentElement.style.setProperty('--radius', `${radius}rem`)
  document.documentElement.classList.add(`theme-${theme}`)
})

// Whenever the theme value changes, update the document class list
const updateTheme = (theme: Theme['name']) => {
  document.documentElement.classList.remove(
    ...allColors.map(color => `theme-${color}`),
  )
  document.documentElement.classList.add(`theme-${theme}`)
  emit('update:theme', theme)
}

// Whenever the radius value changes, update the document style
const updateRadius = (radius: number) => {
  document.documentElement.style.setProperty('--radius', `${radius}rem`)
  emit('update:radius', radius)
}
</script>
