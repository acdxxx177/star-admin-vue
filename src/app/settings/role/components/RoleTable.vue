<template>
  <div>
    <vxe-table :data="data" ref="table">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="角色名称"></vxe-column>
      <vxe-column field="description" title="描述"></vxe-column>
      <vxe-column field="createdAt" title="创建时间" :formatter="formatDate"></vxe-column>
      <vxe-column field="updatedAt" title="更新时间" :formatter="formatDate"></vxe-column>
      <vxe-column title="控制">
        <template #default="{ row }">
          <Button variant="link" @click="handleChange(row)">编辑</Button>
          <Button variant="link" @click="handlePermission(row)">管理权限</Button>
          <DeletePopover :row="row" @delete="handleDelete" />
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { type VxeTableInstance, VxeTable, VxeColumn } from 'vxe-table'
import { Button } from '@/core/shared/components/ui/button'
import { DeletePopover } from '@/core/shared/components/globe/delete-popover'
import { useFormatData } from '@/core/utils/format-data'
import type { RoleType } from '../types'
import type { PermissionGroupByResourceType } from '@/app/settings/permission/types'

defineProps<{
  data: RoleType[];
  permissionGroup: PermissionGroupByResourceType[]
}>()

const tableRef = useTemplateRef<VxeTableInstance<RoleType>>('table')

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
    const role = await new Promise<RoleType>((resolve, reject) => {
      emit('edit', toRow, resolve, reject)
    })
    tableRef.value?.setRow(row, role)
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
    const role = await new Promise<RoleType>((resolve, reject) => {
      emit('assignPermissionsToRole', toRow, resolve, reject)
    })
    tableRef.value?.setRow(row, role)
  } catch (e) {
    if (e instanceof Error) {
      console.error(e.message)
    }
  }
}

/**
 * 日期格式化
 */
const formatDate = useFormatData<RoleType>()
</script>
