<template>
  <Table class="border [&_td]:text-center [&_th]:text-center">
    <TableHeader>
      <TableRow>
        <TableHead>序号</TableHead>
        <TableHead>头像</TableHead>
        <TableHead>名字</TableHead>
        <TableHead>邮箱</TableHead>
        <TableHead>电话</TableHead>
        <TableHead>部门</TableHead>
        <TableHead>是否激活</TableHead>
        <TableHead>是否禁用</TableHead>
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
            <Avatar class="cursor-pointer">
              <AvatarImage :src="row.avatar || ''" alt="用户头像" />
              <AvatarFallback>{{ row.name.charAt(0) }}</AvatarFallback>
            </Avatar>
          </TableCell>
          <TableCell>
            {{ row.name }}
          </TableCell>
          <TableCell>
            {{ row.email }}
          </TableCell>
          <TableCell>
            {{ row.phone }}
          </TableCell>
          <TableCell>
            {{ row.departmentId }}
          </TableCell>
          <TableCell>
            <Tag :type="row.isActivated ? 'success' : 'default'">{{ row.isActivated ? '已激活' : '未激活' }}</Tag>
          </TableCell>
          <TableCell>
            <Switch :checked="row.isDisabled" @update:checked="changeDisabled(row)"></Switch>
            <span>{{ row.isDisabled ? '已禁用' : '未禁用' }}</span>
          </TableCell>
          <TableCell>
            {{ formatDate(row.createdAt) }}
          </TableCell>
          <TableCell>
            {{ row.updatedAt ? formatDate(row.updatedAt) : '--' }}
          </TableCell>
          <TableCell class="flex justify-center border-l-2">
            <Button variant="link">编辑</Button>
            <Button variant="link">管理角色</Button>
            <DeletePopover :row="row" />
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
  <TablePagination :total="total" :pageSize="pageSize" v-model:current-page="currentPage" class="pt-1.5" />
</template>

<script setup lang="ts">
import type { User } from '../types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/core/shared/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/core/shared/components/ui/avatar'
import { Tag } from '@/core/shared/components/ui/tag'
import { Switch } from '@/core/shared/components/ui/switch'
import { useFormatData } from '@/core/utils/format-data'
import { TablePagination } from '@/core/shared/components/globe/table-pagination'

defineProps<{
  data: User[]
}>()

/**
 * 日期格式化
 */
const formatDate = useFormatData()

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

</script>
