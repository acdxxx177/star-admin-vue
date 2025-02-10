import type { PermissionType } from '../types';
import type { CreatePermissionDto, UpdatePermissionDto } from '../schema';
import { getApi } from '@/core/shared/lib/http';
// API前缀
const apiPrefix = '/permissions';

/**
 * 获取权限列表
 * @returns 权限列表
 */
export const getPermissionsList = async (): Promise<PermissionType[]> => {
  const response = await getApi().get<PermissionType[]>(apiPrefix);
  if (!response.data || !response.success) {
    throw new Error(response.message || '获取权限列表失败');
  }
  return response.data;
};

/**
 * 根据id获取权限
 * @param id 权限id
 * @returns 权限
 */
export const getPermission = async (id: string): Promise<PermissionType> => {
  const response = await getApi().get<PermissionType>(`${apiPrefix}/${id}`);
  if (!response.data || !response.success) {
    throw new Error(response.message || '获取权限失败');
  }
  return response.data;
};

/**
 * 创建权限
 * @param permission 权限
 * @returns 权限
 */
export const createPermission = async (
  permission: CreatePermissionDto,
): Promise<PermissionType> => {
  const response = await getApi().post<PermissionType>(apiPrefix, permission);
  if (!response.data || !response.success) {
    throw new Error(response.message || '创建权限失败');
  }
  return response.data;
};

/**
 * 更新权限
 * @param permission 权限
 * @returns 权限
 */
export const updatePermission = async (
  permission: UpdatePermissionDto,
): Promise<PermissionType> => {
  const response = await getApi().put<PermissionType>(`${apiPrefix}/${permission.id}`, permission);
  if (!response.data || !response.success) {
    throw new Error(response.message || '更新权限失败');
  }
  return response.data;
};

/**
 * 删除权限
 * @param id 权限id
 * @returns 权限
 */
export const deletePermission = async (id: string): Promise<{ success: boolean }> => {
  const response = await getApi().delete<{ success: boolean }>(`${apiPrefix}/${id}`);
  if (!response.data || !response.success) {
    throw new Error(response.message || '删除权限失败');
  }
  return response.data;
};
