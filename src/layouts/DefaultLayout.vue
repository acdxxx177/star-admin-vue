<template>
  <div class="min-h-screen bg-background text-foreground">
    <div class="absolute right-4 pt-4">
      <!-- 主题选择 -->
      <ThemePopover v-model:theme="theme" v-model:radius="radius" />
      <!-- 暗黑模式切换按钮 -->
      <Button variant="ghost" size="icon" @click="toggleDarkMode">
        <Sun v-if="layoutStore.isDarkMode" class="h-5 w-5" />
        <Moon v-else class="h-5 w-5" />
      </Button>
    </div>
    <router-view />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useLayoutStore } from './store/layout'
import { useDark, useToggle } from '@vueuse/core'
import { Button } from '@/core/shared/components/ui/button'
import { ThemePopover } from '@/core/shared/components/layout/themes/index'
import {
  Moon,
  Sun,
} from 'lucide-vue-next'
const layoutStore = useLayoutStore()
const isDark = useDark()

// 切换主题
const toggleDarkMode = () => {
  layoutStore.toggleDarkMode()
  // 这里添加切换主题的具体实现
  useToggle(isDark)()
}

// 主题选择
const theme = computed({
  get: () => layoutStore.theme,
  set: (value) => layoutStore.setTheme(value)
})

// 圆角选择
const radius = computed({
  get: () => layoutStore.radius,
  set: (value) => layoutStore.setRadius(value)
})
</script>
