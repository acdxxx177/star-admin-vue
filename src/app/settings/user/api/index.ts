import { getApi } from '@/core/shared/lib/http';
import type { User, PaginationParams, UserListResponse } from '../types';

// API前缀
const apiPrefix = '/user';

export const getUserList = async (params: PaginationParams): Promise<UserListResponse> => {
  const response = await getApi().get<UserListResponse>(`${apiPrefix}`, {
    params,
  });
  if (!response.data || !response.success) {
    throw new Error(response.message || '获取用户列表失败');
  }
  return response.data;
};
/**
 * 禁用用户
 * @param id 用户id
 * @param disabled 状态
 * @returns 用户信息
 */
export const disableUser = async (id: string, disabled: boolean): Promise<User> => {
  const response = await getApi().put<User>(`${apiPrefix}/${id}/disable`, { disabled });
  if (!response.data || !response.success) {
    throw new Error(response.message || '获取用户列表失败');
  }
  return response.data;
};
