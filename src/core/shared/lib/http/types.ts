import type {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import type { HttpError } from './error'
import type { RefreshTokenResponse } from '@/app/auth/domain/types'

export enum ResponseCode {
  SUCCESS = 200,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_ERROR = 500,
}

export interface ApiResponse<T = unknown> {
  success: boolean
  code: ResponseCode
  message: string
  data: T | null
}

export interface HttpClientConfig extends AxiosRequestConfig {
  /**
   * 是否显示错误提示
   */
  showError?: boolean
  /**
   * 是否禁用全局loading
   */
  disableLoading?: boolean
  /**
   * 是否跳过认证检查
   */
  skipAuth?: boolean
  /**
   * 是否跳过错误处理
   */
  skipErrorHandler?: boolean
  /**
   * 自定义错误处理
   */
  errorHandler?: (error: HttpError) => void | Promise<void>
}

export interface RequestInterceptor {
  onFulfilled?: (
    config: InternalAxiosRequestConfig,
  ) => InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig>
  onRejected?: (error: unknown) => unknown
}

export interface ResponseInterceptor {
  onFulfilled?: <T>(
    response: AxiosResponse<ApiResponse<T>>,
  ) => AxiosResponse<ApiResponse<T>> | Promise<AxiosResponse<ApiResponse<T>>>
  onRejected?: (error: AxiosError | HttpError) => unknown
}

// 请求重试配置
export interface RetryConfig {
  /**
   * 最大重试次数
   */
  maxRetries?: number
  /**
   * 重试延迟(ms)
   */
  retryDelay?: number
  /**
   * 是否在刷新token后重试
   */
  retryAfterRefresh?: boolean
}

// HTTP方法类型
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

// 请求配置
export interface RequestConfig<D = unknown> extends HttpClientConfig {
  method: HttpMethod
  url: string
  data?: D
  params?: Record<string, unknown>
  retry?: RetryConfig
}

export interface TokenUtils {
  token: () => string | null
  handleUnauthorized: () => Promise<RefreshTokenResponse>
}

// 扩展 AxiosRequestConfig 以支持自定义属性
declare module 'axios' {
  interface AxiosRequestConfig {
    skipAuth?: boolean
    skipErrorHandler?: boolean
    showError?: boolean
    disableLoading?: boolean
    errorHandler?: (error: HttpError) => void | Promise<void>
  }
}
