<template>
  <Table class="border [&_td]:text-center [&_th]:text-center">
    <TableHeader>
      <TableRow>
        <TableHead>序号</TableHead>
        <TableHead>角色名称</TableHead>
        <TableHead>描述</TableHead>
        <TableHead>创建时间</TableHead>
        <TableHead>更新时间</TableHead>
        <TableHead>管理角色</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <template v-if="data.length">
        <TableRow v-for="(row, index) in data" :key="row.id">
          <TableCell>
            {{ index + 1 }}
          </TableCell>
          <TableCell>
            {{ row.name }}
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
          <TableCell class="flex justify-center border-l-2">
            <Button variant="link" @Click="handleChange(row)">编辑</Button>
            <Button variant="link" @click="handlePermission(row)">管理权限</Button>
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
import type { RoleType } from '../types'

defineProps<{
  data: RoleType[];
}>()

//日期格式化
const formatDate = useFormatData()

const emit = defineEmits<{
  (e: 'edit', row: RoleType, resolve: (user: RoleType) => void, reject: (reject: unknown) => void): void;
  (e: 'delete', id: string, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void): void;
  (e: 'assignPermissionsToRole', row: RoleType, resolve: (role: RoleType) => void, reject: (reject: unknown) => void): void;
}>()

/**
 * 编辑表格
 * @param row 值
 */
const handleChange = async (row: RoleType) => {
  const toRow = { ...row }
  try {
    await new Promise<RoleType>((resolve, reject) => {
      emit('edit', toRow, resolve, reject)
    })
  } catch (e) {
    if (e instanceof Error) {
      console.error(e.message)
    }
  }
}

/**
 * 删除角色
 * @param row 值
 */
const handleDelete = async (row: RoleType, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void) => {
  emit('delete', row.id, resolve, reject)
}

const handlePermission = async (row: RoleType) => {
  const toRow = { ...row }
  try {
    await new Promise<RoleType>((resolve, reject) => {
      emit('assignPermissionsToRole', toRow, resolve, reject)
    })
  } catch (e) {
    if (e instanceof Error) {
      console.error(e.message)
    }
  }
}
</script>
