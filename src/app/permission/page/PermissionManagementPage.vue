<template>
  <div class="p-6">
    <!-- 权限列表 -->
    <h1 class="text-2xl font-bold mb-4">权限管理</h1>
    <div class="mb-4">
      <Button @click="openCreateModal">
        创建权限
      </Button>
    </div>
    <!-- 权限列表 -->
    <permission-table :data="permissions" @edit="openEditModal" @delete="deletePermissionById"></permission-table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Button } from '@/core/shared/components/ui/button';
import {
  getPermissionsList,
  createPermission,
  updatePermission,
  deletePermission,
} from '../api';
import type { PermissionType } from '../types';
import PermissionTable from '../components/PermissionTable.vue';
import { useCreatFiled, useUpdateFiled, useUpdateDependencies } from '../config';
import { createPermissionSchema, updatePermissionSchema } from '../schema/';
import type { CreatePermissionDto, UpdatePermissionDto } from '../schema/';
import { eventHub, Events } from '@/core/shared/events';
import { useDialogForm } from '@/core/shared/components/globe/dialog-form';

const permissions = ref<PermissionType[]>([]);

// 获取权限列表
const fetchPermissions = async () => {
  try {
    permissions.value = await getPermissionsList();
  } catch (error) {
    console.error('获取权限列表失败:', error);
  }
};

// 打开创建模态框
const openCreateModal = () => {
  useDialogForm({
    title: '新增',
    description: '新增权限',
    schema: createPermissionSchema(),
    filed: useCreatFiled(),
    onSubmit: async (data: CreatePermissionDto) => {
      try {
        const permission = await createPermission(data)
        permissions.value.push(permission)
      } catch (error) {
        eventHub.emit(Events.GLOBAL_ERROR, {
          code: '500',
          message: '新增权限失败',
          details: error,
          timestamp: Date.now(),
        })
      }
    },
  })
};

// 打开编辑模态框
const openEditModal = (permission: PermissionType, resolve: (user: PermissionType) => void, reject: (reject: unknown) => void) => {
  useDialogForm({
    title: '编辑',
    description: '编辑权限',
    schema: updatePermissionSchema(permission),
    filed: useUpdateFiled(),
    dependencies: useUpdateDependencies(),
    onSubmit: async (data: UpdatePermissionDto) => {
      try {
        const permission = await updatePermission(data)
        const index = permissions.value.findIndex((item) => item.id === permission.id)
        if (index !== -1) {
          permissions.value[index] = permission
        }
        resolve(permission)
      } catch (error) {
        eventHub.emit(Events.GLOBAL_ERROR, {
          code: '500',
          message: '更新权限失败',
          details: error,
          timestamp: Date.now(),
        })
        reject(error)
      }
    },
  })
};

// 删除权限
const deletePermissionById = async (id: string, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void) => {
  try {
    await deletePermission(id)
    permissions.value = permissions.value.filter((permission) => permission.id !== id)
    resolve(true)
  } catch (error) {
    eventHub.emit(Events.GLOBAL_ERROR, {
      code: '500',
      message: '删除权限失败',
      details: error,
      timestamp: Date.now(),
    })
    reject(error)
  }
};

onMounted(() => {
  fetchPermissions();
});
</script>
