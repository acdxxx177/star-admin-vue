<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'

const route = useRoute()

const currentLayout = computed(() => {
  const layout = route.meta.layout
  if (layout === 'main') return MainLayout
  return DefaultLayout
})
</script>

<template>
  <component :is="currentLayout">
    <router-view />
  </component>
</template>
