import type { RoleType, CreatRoleRequstType, UpdateRoleRequstType } from '../types'
import { getApi } from '@/core/shared/lib/http'
// API前缀
const apiPrefix = '/roles'

/**
 * 获得角色列表
 * @returns 角色列表
 */
export const getRolesList = async (): Promise<RoleType[]> => {
  const response = await getApi().get<RoleType[]>(apiPrefix)
  if (!response.data || !response.success) {
    throw new Error(response.message || '获取角色列表失败')
  }
  return response.data
}

/**
 * 根据id获得角色
 * @param id 角色id
 * @returns 角色
 */
export const getRole = async (id: string): Promise<RoleType> => {
  const response = await getApi().get<RoleType>(`${apiPrefix}/${id}`)
  if (!response.data || !response.success) {
    throw new Error(response.message || '获取角色失败')
  }
  return response.data
}

/**
 * 创建角色
 * @param role 角色
 * @returns 角色
 */
export const createRole = async (role: CreatRoleRequstType): Promise<RoleType> => {
  const response = await getApi().post<RoleType>(apiPrefix, role)
  if (!response.data || !response.success) {
    throw new Error(response.message || '创建角色失败')
  }
  return response.data
}

/**
 * 更新角色
 * @param role 角色
 * @returns 角色
 */
export const updateRole = async (role: UpdateRoleRequstType): Promise<RoleType> => {
  const response = await getApi().put<RoleType>(apiPrefix + '/' + role.id, role)
  if (!response.data || !response.success) {
    throw new Error(response.message || '更新角色失败')
  }
  return response.data
}

/**
 * 删除角色
 * @param id 角色id
 * @returns 角色
 */
export const deleteRole = async (id: string): Promise<RoleType> => {
  const response = await getApi().delete<RoleType>(apiPrefix + '/' + id)
  if (!response.data || !response.success) {
    throw new Error(response.message || '删除角色失败')
  }
  return response.data
}

/**
 * 分配权限给角色
 * @param roleId 角色id
 * @param permissionIds 权限id列表
 * @returns 角色
 */
export const assignPermissionsToRole = async (
  roleId: string,
  permissionIds: string[],
): Promise<RoleType> => {
  const response = await getApi().post<RoleType>(apiPrefix + '/' + roleId + '/permissions', {
    roleId,
    permissionIds,
  })
  if (!response.data || !response.success) {
    throw new Error(response.message || '分配权限失败')
  }
  return response.data
}
