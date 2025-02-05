// 用户类型定义
export type Department = {
  id: string;
  name: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  department?: Department;
  departmentId?: string;
  authId?: string;
  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;
  isActivated: boolean;
  isDisabled: boolean;
};

// 分页参数
export type PaginationParams = {
  page?: number;
  pageSize?: number;
  keyword?: string;
};

// 用户列表响应
export type UserListResponse = {
  total: number;
  page: number;
  pageSize: number;
  list: User[];
};
