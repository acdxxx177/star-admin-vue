<script setup lang="ts">
// Define props for the Tag component
const props = defineProps({
  type: {
    type: String as () => 'success' | 'error' | 'warning' | 'info' | 'default',
    default: 'default',
  },
});
</script>

<template>
  <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium" :class="{
    'bg-green-100 text-green-800': props.type === 'success',
    'bg-red-100 text-red-800': props.type === 'error',
    'bg-yellow-100 text-yellow-800': props.type === 'warning',
    'bg-blue-100 text-blue-800': props.type === 'info',
    'bg-gray-100 text-gray-800': props.type === 'default',
  }">
    <slot>Tag</slot>
  </span>
</template>
