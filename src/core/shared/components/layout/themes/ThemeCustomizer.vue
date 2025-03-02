<template>
  <div class="p-4">
    <div class="space-y-1.5">
      <Label for="color" class="text-xs"> 主题色 </Label>
      <div class="grid grid-cols-3 gap-2 py-1.5">
        <Button v-for="(color, index) in allColors" :key="index" variant="outline" class="justify-start h-8 px-3"
          :class="color === theme
            ? 'border-foreground border-2'
            : ''
            " @click="theme = color">
          <span class="flex items-center justify-center w-5 h-5 rounded-full shrink-0"
            :style="{ backgroundColor: colorsValues[color] }">
            <Check v-if="color === theme" class="w-3 h-3 text-white" />
          </span>
          <span class="ml-2 text-xs capitalize">
            {{ color }}
          </span>
        </Button>
      </div>
    </div>
    <div class="space-y-1.5 pt-6">
      <Label for="radius" class="text-xs"> 圆角 </Label>
      <div class="grid grid-cols-5 gap-2 py-1.5">
        <Button v-for="(r, index) in RADII" :key="index" variant="outline" class="justify-center h-8 px-3" :class="r === radius
          ? 'border-foreground border-2'
          : ''
          " @click="radius = r">
          <span class="text-xs">
            {{ r }}
          </span>
        </Button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { type Color, RADII, colorsValues } from './data'
import { Button } from '@/core/shared/components/ui/button'
import { Label } from '@/core/shared/components/ui/label'
import { Check } from 'lucide-vue-next'

defineProps<{
  allColors: Color[]
}>()

const theme = defineModel<Color>('theme', { required: true })
const radius = defineModel<number>('radius', { required: true })
</script>
