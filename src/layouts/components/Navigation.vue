<template>
  <MoblieNavigation v-if="isMobile" v-model:open-sheet="layoutStore.isMobileNavOpen" />
  <DesktopNavigation v-else :is-sidebar-collapsed="layoutStore.getSidebarCollapsed" />
</template>
<!-- 导航菜单组件 -->
<script setup lang="ts">
import { MoblieNavigation, DesktopNavigation } from './navigation'
import { useMediaQuery } from '@vueuse/core'
import { useLayoutStore } from '../store/layout'

const layoutStore = useLayoutStore()

// 响应式检测是否为移动设备
const isMobile = useMediaQuery('(max-width: 768px)')
</script>
