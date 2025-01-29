import type { HttpClientConfig } from './types'
import type { AuthService } from '@/app/auth/service/authService'
import { HttpClient } from './HttpClient'

let _apiInstance: HttpClient | null = null
let _authService: AuthService | null = null

// 初始化函数（在应用启动时调用）
export function initApiServices(authService: AuthService) {
  /**
   * 默认HTTP客户端实例配置
   */
  const defaultConfig: HttpClientConfig = {
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  }
  _authService = authService
  _apiInstance = new HttpClient(defaultConfig, {
    token: () => authService.token,
    handleUnauthorized: authService.refreshTokenHandle,
  })
}

// 获取API服务实例
// 获取已初始化的 API 实例
export const getApi = () => {
  if (!_apiInstance) throw new Error('API 未初始化')
  return _apiInstance
}
