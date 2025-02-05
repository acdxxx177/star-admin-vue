import { getApi } from '@/core/shared/lib/http';
import type { User, PaginationParams, UserListResponse } from '../types';

// 获取用户列表
export const getUserList = async (params: PaginationParams): Promise<UserListResponse> => {
  const response = await getApi().get('/api/user', { params });

  if (!response.data || !response.success) {
    throw new Error(response.message || '获取用户列表失败');
  }

  const { total, page, pageSize, list } = response.data as UserListResponse;
  return { total, page, pageSize, list };
};

// 获取用户详情
export const getUserDetail = async (id: string): Promise<User> => {
  const response = await getApi().get(`/api/user/${id}`);

  if (!response.data || !response.success) {
    throw new Error(response.message || '获取用户详情失败');
  }

  const { id: userId, name, email, phone, avatar, department } = response.data as User;
  return { id: userId, name, email, phone, avatar, department };
};

// 更新用户信息
export const updateUser = async (id: string, data: Partial<User>): Promise<User> => {
  const response = await getApi().put(`/api/user/${id}`, data);

  if (!response.data || !response.success) {
    throw new Error(response.message || '更新用户信息失败');
  }

  const { id: userId, name, email, phone, avatar, department } = response.data as User;
  return { id: userId, name, email, phone, avatar, department };
};
