<template>
  <div>
    <vxe-table :data="data" ref='table'>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="resource" title="资源名字"></vxe-column>
      <vxe-column field="action" title="操作"></vxe-column>
      <vxe-column field="description" title="描述"></vxe-column>
      <vxe-column field="createdAt" title="创建时间" :formatter="formatDate"></vxe-column>
      <vxe-column field="updatedAt" title="更新时间" :formatter="formatDate"></vxe-column>
      <vxe-column>
        <template #default="{ row }">
          <Button variant="link" @Click="handleChange(row)">编辑</Button>
          <PermissionDelPopover :row="row" @delete="handleDelete" />
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { type VxeColumnPropTypes, type VxeTableInstance, VxeTable, VxeColumn, VxePager } from 'vxe-table'
import { Button } from '@/core/shared/components/ui/button';
import { useDateFormat } from '@vueuse/core'
import PermissionDelPopover from './PermissionDelPopover.vue'
import type { PermissionType } from '../types'

defineProps<{
  data: PermissionType[]
}>()

const tableRef = useTemplateRef<VxeTableInstance<PermissionType>>('table')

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
    const permission = await new Promise<PermissionType>((resolve, reject) => {
      emit('edit', toRow, resolve, reject)
    })
    tableRef.value?.setRow(row, permission)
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
/**
 * 日期格式化
 * @param param0 单元格值
 */
const formatDate: VxeColumnPropTypes.Formatter<PermissionType> = ({ cellValue }) => {
  return useDateFormat(cellValue, 'YYYY-MM-DD HH:mm:ss', { locales: 'zh-CN' }).value
}
</script>
