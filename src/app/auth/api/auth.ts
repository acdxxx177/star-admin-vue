import { getApi } from '@/core/shared/lib/http'
import type {
  LoginCredentials,
  LoginResponse,
  RefreshTokenResponse,
  RegisterCredentials,
  RegisterResponse,
  ActivateCredentials,
  ActivateResponse,
} from '@/app/auth/domain/types'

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
  if (!response.success || !response.success) {
    throw new Error(response.message || '登录请求失败')
  }
  // 返回响应数据
  return response.data!
}

/**
 * 用户注册
 * @param credentials 注册信息
 * @returns 注册响应
 */
export const register = async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
  // 发送注册请求
  const response = await getApi().post<RegisterResponse>(apiPrefix + '/register', credentials)

  if (!response.data || !response.success) {
    throw new Error(response.message || '注册请求失败')
  }
  return response.data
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
  if (!response.data || !response.success) {
    throw new Error(response.message || '刷新Token请求失败')
  }
  // 返回新token
  return response.data
}

/**
 * 激活账号
 * @param credentials 激活信息
 * @returns 激活响应
 */
export const activate = async (credentials: ActivateCredentials): Promise<ActivateResponse> => {
  // 发送激活请求
  const response = await getApi().get<ActivateResponse>(
    `${apiPrefix}/activate?userid=${credentials.userId}&code=${credentials.code}`,
  )

  if (!response.data || !response.success) {
    throw new Error(response.message || '激活请求失败')
  }

  return response.data
}
