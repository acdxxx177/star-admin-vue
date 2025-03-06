<template>
  <Table class="border [&_td]:text-center [&_th]:text-center">
    <TableHeader>
      <TableRow>
        <TableHead v-for="(value, index) in column" :key="index">
          {{ value }}
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <template v-if="data.length">
        <TableRow v-for="(row, index) in data" :key="row.id">
          <TableCell>
            {{ index + 1 }}
          </TableCell>
          <TableCell>
            {{ row.resource }}
          </TableCell>
          <TableCell>
            {{ row.action }}
          </TableCell>
          <TableCell>
            {{ row.description }}
          </TableCell>
          <TableCell>
            {{ formatDate(row.createdAt) }}
          </TableCell>
          <TableCell>
            {{ row.updatedAt ? formatDate(row.updatedAt) : '--' }}
          </TableCell>
          <TableCell class="flex justify-center border-l">
            <Button variant="link" @Click="handleChange(row)">编辑</Button>
            <DeletePopover :row="row" @delete="handleDelete" />
          </TableCell>
        </TableRow>
      </template>

      <TableRow v-else>
        <TableCell class="h-24 text-center">
          No results.
        </TableCell>
      </TableRow>
    </TableBody>

  </Table>
</template>
<script setup lang="ts">
import type { PermissionType } from '../types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/core/shared/components/ui/table'
import { Button } from '@/core/shared/components/ui/button'
import { DeletePopover } from '@/core/shared/components/globe/delete-popover'
import { useFormatData } from '@/core/utils/format-data'

defineProps<{
  data: PermissionType[]
}>()

// 列定义
const column = Object.freeze([
  '序号',
  '资源名字',
  '操作名',
  '描述',
  '创建时间',
  '更新时间',
  '管理权限'
])

//日期格式化
const formatDate = useFormatData()

const emit = defineEmits<{
  (e: 'edit', row: PermissionType, resolve: (user: PermissionType) => void, reject: (reject: unknown) => void): void
  (e: 'delete', id: string, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void): void
}>()

/**
 * 编辑表格
 * @param row 值
 */
const handleChange = async (row: PermissionType) => {
  const toRow = { ...row }
  try {
    await new Promise<PermissionType>((resolve, reject) => {
      emit('edit', toRow, resolve, reject)
    })
  } catch (e) {
    if (e instanceof Error) {
      console.error(e.message)
    }
  }
}

/**
 * 删除权限
 * @param row 值
 */
const handleDelete = async (row: PermissionType, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void) => {
  emit('delete', row.id, resolve, reject)
}
</script>
