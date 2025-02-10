<template>
  <Pagination :total="total" v-model:page="currentPage" :itemsPerPage="pageSize" :sibling-count="1" show-edges
    :default-page="1">
    <PaginationList v-slot="{ items }" class="flex items-center gap-1">
      <PaginationFirst />
      <PaginationPrev />

      <template v-for="(item, index) in items">
        <PaginationListItem v-if="item.type === 'page'" :key="index" :value="item.value" as-child>
          <Button class="w-10 h-10 p-0" :variant="item.value === currentPage ? 'default' : 'outline'"
            @click="handlePageChange(item.value)">
            {{ item.value }}
          </Button>
        </PaginationListItem>
        <PaginationEllipsis v-else :key="item.type" :index="index" />
      </template>

      <PaginationNext />
      <PaginationLast />
    </PaginationList>
  </Pagination>
</template>
<script setup lang="ts">
import {
  Button,
} from '@/core/shared/components/ui/button'

import {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationLast,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev,
} from '@/core/shared/components/ui/pagination'

defineProps<{
  total: number
  pageSize: number
}>()
const currentPage = defineModel('currentPage', { type: Number, default: 1 })

const emit = defineEmits<{
  (e: 'update:currentPage', page: number): void
}>()

const handlePageChange = (page: number) => {
  emit('update:currentPage', page)
}

</script>
