import { getApi } from '@/core/shared/lib/http'
import { eventHub, Events } from '@/core/shared/events'
import type { LoginCredentials, LoginResponse, RefreshTokenResponse } from '@/app/auth/domain/types'

// API前缀
const apiPrefix = '/auth'

/**
 * 登录请求
 * @param credentials 认证凭证
 * @returns 认证响应
 */
export const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  // 发送登录请求
  const response = await getApi().post<LoginResponse>(apiPrefix + '/login', credentials)
  // 发送登录成功事件
  eventHub.emit(Events.AUTH_LOGIN_SUCCESS, {
    userId: response.data!.user.id,
    user: response.data!.user,
    token: response.data!.token,
    timestamp: Date.now(),
  })
  // 返回响应数据
  return response.data!
}

/**
 * 刷新token
 * @param refreshToken 刷新token
 * @returns 刷新token响应
 */
export const refreshToken = async (refreshToken: string): Promise<RefreshTokenResponse> => {
  // 发送刷新token请求
  const response = await getApi().post<RefreshTokenResponse>(apiPrefix + '/refreshToken', {
    refreshToken,
  })
  // 返回新token
  return response.data!
}
