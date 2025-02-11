// 角色类型定义
export type RoleType = {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;
};

/**
 * 创建角色请求
 */
export type CreatRoleRequstType = Omit<RoleType, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>;

/**
 * 更新角色请求
 */
export type UpdateRoleRequstType = Omit<RoleType, 'createdAt' | 'updatedAt' | 'deletedAt'>;
