<script setup lang="ts">
import { ref } from 'vue'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/core/shared/components/ui/table'
import { FlexRender, useVueTable, getCoreRowModel } from '@tanstack/vue-table'
import { user_columns } from '../config/user-columns'
import type { User } from '../types/index'

const table = useVueTable<User>({
  columns: user_columns,
  data: [],
  getCoreRowModel: getCoreRowModel(),
})
</script>

<template>
  <div class="">

  </div>
</template>
