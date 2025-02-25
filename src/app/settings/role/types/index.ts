// 角色类型定义
export type RoleType = {
  id: string
  name: string
  description: string
  permissions: string[]
  createdAt: Date
  updatedAt?: Date
  deletedAt?: Date
}

/**
 * 创建角色请求
 */
export type CreatRoleRequstType = Omit<
  RoleType,
  'id' | 'permissions' | 'createdAt' | 'updatedAt' | 'deletedAt'
>

/**
 * 更新角色请求
 */
export type UpdateRoleRequstType = Omit<
  RoleType,
  'permissions' | 'createdAt' | 'updatedAt' | 'deletedAt'
>
