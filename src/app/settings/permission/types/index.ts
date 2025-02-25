// 权限类型定义
export type PermissionType = {
  id: string
  resource: string
  action: string
  description: string
  createdAt: Date
  updatedAt?: Date
  deletedAt?: Date
}

export type PermissionGroupByResourceType = {
  resource: string
  children: Omit<PermissionType, 'resource'>[]
}
