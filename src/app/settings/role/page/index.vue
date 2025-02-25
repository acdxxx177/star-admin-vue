<template>
  <div class="p-6">
    <!-- 角色列表 -->
    <h1 class="text-2xl font-bold mb-4">角色管理</h1>
    <div class="mb-4">
      <Button @click="openCreateModal">
        创建角色
      </Button>
    </div>
    <!-- 角色列表 -->
    <role-table :data="roles" @edit="openEditModal" @delete="deleteRoleById" :permission-group="permissionGroup"
      @assign-permissions-to-role="addPermissionToRole"></role-table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Button } from '@/core/shared/components/ui/button'
import {
  getRolesList,
  createRole,
  updateRole,
  deleteRole,
  assignPermissionsToRole
} from '../api'
import type { RoleType } from '../types'
import RoleTable from '../components/RoleTable.vue'
import { useCreatFiled, useUpdateFiled, useUpdateDependencies } from '../config'
import { createRoleSchema, updateRoleSchema } from '../schema'
import type { CreateRoleDto, UpdateRoleDto } from '../schema'
import { eventHub, Events } from '@/core/shared/events'
import { useDialogForm } from '@/core/shared/components/globe/dialog-form'
import { usePermissionForm } from '../components/permission-form'
import type { PermissionGroupByResourceType } from '@/app/settings/permission/types'
import { getPermissionsList } from '@/app/settings/permission/api'
import { arrayGroupBy } from '@/core/utils/array'

const roles = ref<RoleType[]>([])
const permissionGroup = ref<PermissionGroupByResourceType[]>([])

// 获取角色列表
const fetchRoles = async () => {
  try {
    roles.value = await getRolesList()
  } catch (error) {
    console.error('获取角色列表失败:', error)
  }
}

// 获取权限列表
const fecthPermission = async () => {
  try {
    const permissions = await getPermissionsList()
    permissionGroup.value = arrayGroupBy(permissions, 'resource')
  } catch (error) {
    console.error('获取角色列表失败:', error)
  }
}

// 打开创建模态框
const openCreateModal = () => {
  useDialogForm({
    title: '新增',
    description: '新增角色',
    schema: createRoleSchema(),
    filed: useCreatFiled(),
    onSubmit: async (data: CreateRoleDto) => {
      try {
        const role = await createRole(data)
        roles.value.push(role)
      } catch (error) {
        eventHub.emit(Events.GLOBAL_ERROR, {
          code: '500',
          message: '新增角色失败',
          details: error,
          timestamp: Date.now(),
        })
      }
    },
  })
}

// 打开编辑模态框
const openEditModal = (role: RoleType, resolve: (user: RoleType) => void, reject: (reject: unknown) => void) => {
  useDialogForm({
    title: '编辑',
    description: '编辑角色',
    schema: updateRoleSchema(role),
    filed: useUpdateFiled(),
    dependencies: useUpdateDependencies(),
    onSubmit: async (data: UpdateRoleDto) => {
      try {
        const updatedRole = await updateRole(data)
        const index = roles.value.findIndex((item) => item.id === updatedRole.id)
        if (index !== -1) {
          roles.value[index] = updatedRole
        }
        resolve(updatedRole)
      } catch (error) {
        eventHub.emit(Events.GLOBAL_ERROR, {
          code: '500',
          message: '更新角色失败',
          details: error,
          timestamp: Date.now(),
        })
        reject(error)
      }
    },
  })
}

// 删除角色
const deleteRoleById = async (id: string, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void) => {
  try {
    await deleteRole(id)
    roles.value = roles.value.filter((role) => role.id !== id)
    resolve(true)
  } catch (error) {
    eventHub.emit(Events.GLOBAL_ERROR, {
      code: '500',
      message: '删除角色失败',
      details: error,
      timestamp: Date.now(),
    })
    reject(error)
  }
}

// 给角色添加权利
const addPermissionToRole = async (role: RoleType, resolve: (role: RoleType) => void, reject: (reject: unknown) => void) => {
  usePermissionForm({
    title: role.name,
    description: '编辑角色',
    permissionsList: permissionGroup.value,
    permission: role.permissions,
    onSubmit: async (permissionId: string[]) => {
      try {
        const updatedRole = await assignPermissionsToRole(role.id, permissionId)
        resolve(updatedRole)
      } catch (error) {
        eventHub.emit(Events.GLOBAL_ERROR, {
          code: '500',
          message: '给角色添加权利失败',
          details: error,
          timestamp: Date.now(),
        })
        reject(error)
      }
    }
  })
}

onMounted(() => {
  fetchRoles()
  fecthPermission()
})
</script>
