<template>
  <div>
    <vxe-table :data="data" ref="table">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="avatar" title="头像">
        <template #default="{ row }">
          <Avatar class="cursor-pointer">
            <AvatarImage :src="row.avatar || ''" alt="用户头像" />
            <AvatarFallback>{{ row.name.charAt(0) }}</AvatarFallback>
          </Avatar>
        </template>
      </vxe-column>
      <vxe-column field="name" title="名字"></vxe-column>
      <vxe-column field="email" title="邮箱"></vxe-column>
      <vxe-column field="phone" title="电话"></vxe-column>
      <vxe-column field="department.name" title="部门"></vxe-column>
      <vxe-column field="isActivated" title="是否激活">
        <template #default="{ row }">
          <Tag :type="row.isActivated ? 'success' : 'default'">{{ row.isActivated ? '已激活' : '未激活' }}</Tag>
        </template>
      </vxe-column>
      <vxe-column field="isDisabled" title="是否禁用">
        <template #default="{ row }">
          <Switch :checked="row.isDisabled" @update:checked="changeDisabled(row)"></Switch>
          <span>{{ row.isDisabled ? '已禁用' : '未禁用' }}</span>
        </template>
      </vxe-column>
      <vxe-column field="createdAt" title="创建时间">
        <template #default="{ row }">
          {{ formatDate(row.createdAt) }}
        </template>
      </vxe-column>
      <vxe-column field="updatedAt" title="更新时间">
        <template #default="{ row }">
          {{ formatDate(row.updatedAt) }}
        </template>
      </vxe-column>
    </vxe-table>
    <table-pagination class="float-right mt-1.5" :total="total" v-model:current-page="currentPage" :page-size="pageSize"
      @update:currentPage="(page) => emit('pageChange', page)"></table-pagination>
  </div>
</template>

<script setup lang="ts">
import type { User } from '../types'
import { VxeTable, VxeColumn } from 'vxe-table'
import { Avatar, AvatarFallback, AvatarImage } from '@/core/shared/components/ui/avatar'
import { Tag } from '@/core/shared/components/ui/tag'
import { Switch } from '@/core/shared/components/ui/switch';
import { useDateFormat } from '@vueuse/core'
import { TablePagination } from '@/core/shared/components/globe/table-pagination'

defineProps<{
  data: User[]
}>()

const currentPage = defineModel('currentPage', { type: Number, default: 1 })
const pageSize = defineModel('pageSize', { type: Number, default: 10 })
const total = defineModel('total', { type: Number, default: 0 })

const emit = defineEmits<{
  (e: 'update:disabled', id: string, disabled: boolean, resolve: (user: User) => void): void
  (e: 'pageChange', page: number): void
}>()
/**
 * 修改用户禁用状态
 * @param rowindex 行号
 * @param id 数据id
 * @param disabled 修改后的状态
 */
const changeDisabled = async (row: User) => {
  // 通过Promise回调函数，将修改后的用户数据传递回来
  const user = await new Promise<User>((resolve) => {
    emit('update:disabled', row.id, !row.isDisabled, resolve)
  })
  row.isDisabled = user.isDisabled
}

const formatDate = (date: string) => {
  return useDateFormat(date, 'YYYY-MM-DD HH:mm:ss', { locales: 'zh-CN' })
}

</script>
