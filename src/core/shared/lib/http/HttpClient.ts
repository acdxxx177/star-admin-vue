import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { eventHub, Events } from '@/core/shared/events'
import { HttpError } from './error'
import { ResponseCode } from './types'
import type {
  ApiResponse,
  HttpClientConfig,
  RequestConfig,
  RequestInterceptor,
  ResponseInterceptor,
  TokenUtils,
} from './types'

/**
 * HTTP客户端类
 *
 * 功能特点：
 * 1. 自动处理认证token的注入和刷新
 * 2. 统一的错误处理和事件通知
 * 3. 支持请求和响应拦截器
 * 4. GET请求参数自动转换
 * 5. 类型安全的API调用
 */
export class HttpClient {
  private instance: AxiosInstance
  private requestInterceptors: RequestInterceptor[] = []
  private responseInterceptors: ResponseInterceptor[] = []
  private isRefreshing = false
  private refreshQueue: Array<(token: string) => void> = []
  private tokenUtils: TokenUtils

  constructor(config: HttpClientConfig, tokenUtils: TokenUtils) {
    this.tokenUtils = tokenUtils
    this.instance = axios.create(config)
    this.setupInterceptors()
  }

  /**
   * 将对象转换为URL查询字符串
   * @example
   * objectToQueryString({ foo: 'bar', baz: 'qux' })
   * // 返回: foo=bar&baz=qux
   */
  private objectToQueryString(params: Record<string, any>): string {
    const searchParams = new URLSearchParams()

    const addParam = (key: string, value: any) => {
      if (value === null || value === undefined) return

      if (Array.isArray(value)) {
        value.forEach((item) => addParam(`${key}[]`, item))
      } else if (typeof value === 'object') {
        Object.entries(value).forEach(([k, v]) => addParam(`${key}[${k}]`, v))
      } else {
        searchParams.append(key, String(value))
      }
    }

    Object.entries(params).forEach(([key, value]) => addParam(key, value))
    return searchParams.toString()
  }

  /**
   * 设置请求和响应拦截器
   * 处理：
   * 1. 认证token注入
   * 2. GET请求参数转换
   * 3. 加载状态管理
   * 4. 错误处理
   * 5. 事件通知
   */
  private setupInterceptors(): void {
    // 请求拦截器
    this.instance.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const finalConfig = { ...config }

        // 处理GET请求参数
        if (finalConfig.method?.toUpperCase() === 'GET' && finalConfig.data && finalConfig.url) {
          const queryString = this.objectToQueryString(finalConfig.data)
          finalConfig.url = `${finalConfig.url}${
            finalConfig.url.includes('?') ? '&' : '?'
          }${queryString}`
          delete finalConfig.data
        }

        // 注入认证token
        if (!config.skipAuth) {
          const token = this.getAccessToken()
          if (token) {
            finalConfig.headers = finalConfig.headers || {}
            finalConfig.headers['Authorization'] = `Bearer ${token}`
          }
        }

        // 开启全局加载状态
        if (!config.disableLoading) {
          eventHub.emit(Events.GLOBAL_LOADING_START)
        }

        // 发出请求开始事件
        eventHub.emit(Events.HTTP_REQUEST_START, {
          url: finalConfig.url || '',
          method: finalConfig.method || 'UNKNOWN',
          timestamp: Date.now(),
        })

        // 执行自定义请求拦截器
        for (const interceptor of this.requestInterceptors) {
          if (interceptor.onFulfilled) {
            const result = await interceptor.onFulfilled(finalConfig)
            Object.assign(finalConfig, result)
          }
        }

        return finalConfig
      },
      async (error) => {
        eventHub.emit(Events.HTTP_REQUEST_ERROR, {
          url: error.config.url || '',
          method: error.config.method || 'UNKNOWN',
          error,
          timestamp: Date.now(),
        })
        return Promise.reject(error)
      },
    )

    // 响应拦截器
    this.instance.interceptors.response.use(
      async (response) => {
        const config = response.config

        // 关闭全局加载状态
        if (!config.disableLoading) {
          eventHub.emit(Events.GLOBAL_LOADING_END)
        }

        // 发出请求结束事件
        eventHub.emit(Events.HTTP_REQUEST_END, {
          url: config.url || '',
          method: config.method || 'UNKNOWN',
          timestamp: Date.now(),
        })

        // 执行自定义响应拦截器
        for (const interceptor of this.responseInterceptors) {
          if (interceptor.onFulfilled) {
            response = await interceptor.onFulfilled(response)
          }
        }

        return response
      },
      async (error: AxiosError) => {
        const config = error.config

        // 关闭全局加载状态
        if (config && !config.disableLoading) {
          eventHub.emit(Events.GLOBAL_LOADING_END)
        }

        // 处理401错误，尝试刷新token
        if (error.response?.status === 401 && config && !config.skipAuth) {
          try {
            const token = await this.handleTokenExpired(config as HttpClientConfig)
            if (token && config) {
              // 使用新token重试请求
              config.headers = config.headers || {}
              config.headers['Authorization'] = `Bearer ${token}`
              return this.instance.request(config)
            }
          } catch (refreshError) {
            // 刷新token失败，触发未授权事件
            eventHub.emit(Events.AUTH_UNAUTHORIZED)
            return Promise.reject(refreshError)
          }
        }

        const httpError = this.normalizeError(error)

        // 处理错误
        if (config && !config.skipErrorHandler) {
          if (config.errorHandler) {
            // 使用自定义错误处理
            await config.errorHandler(httpError)
          } else {
            // 默认错误处理
            this.handleError(httpError)
          }
        }

        // 广播错误事件
        eventHub.emit(Events.HTTP_REQUEST_ERROR, {
          url: config?.url || '',
          method: config?.method || 'UNKNOWN',
          error: httpError,
          timestamp: Date.now(),
        })

        return Promise.reject(httpError)
      },
    )
  }

  /**
   * 处理token过期
   * 1. 使用队列避免并发刷新token
   * 2. 自动重试失败的请求
   */
  private async handleTokenExpired(_failedConfig: HttpClientConfig): Promise<string | null> {
    if (this.isRefreshing) {
      // 如果正在刷新，将请求加入队列
      return new Promise((resolve) => {
        this.refreshQueue.push(resolve)
      })
    }

    this.isRefreshing = true

    try {
      // 刷新token
      const response = await this.tokenUtils.handleUnauthorized()

      // 执行队列中的请求
      this.refreshQueue.forEach((resolve) => resolve(response.token))
      this.refreshQueue = []

      return response.token
    } finally {
      this.isRefreshing = false
    }
  }

  /**
   * 标准化错误格式
   * 将Axios错误转换为应用的HttpError格式
   */
  private normalizeError(error: AxiosError): HttpError {
    const response = error.response?.data as ApiResponse | undefined

    if (response) {
      return new HttpError(response.code, response.message || error.message, response.data, error)
    }

    return new HttpError(
      ResponseCode.INTERNAL_ERROR,
      error.message || '网络请求失败',
      undefined,
      error,
    )
  }

  /**
   * 默认错误处理
   * 发出全局错误事件
   */
  private handleError(error: HttpError): void {
    eventHub.emit(Events.GLOBAL_ERROR, {
      code: error.code,
      message: error.message,
      details: error.data,
      timestamp: Date.now(),
    })
  }

  /**
   * Token管理方法
   */
  private getAccessToken(): string | null {
    return this.tokenUtils.token()
  }

  /**
   * HTTP方法实现
   * 支持完整的类型推断和错误处理
   */
  async request<T = unknown, D = unknown>(config: RequestConfig<D>): Promise<ApiResponse<T>> {
    try {
      const response = await this.instance.request<ApiResponse<T>>(config)
      return response.data
    } catch (error) {
      if (error instanceof HttpError) {
        throw error
      }
      throw this.normalizeError(error as AxiosError)
    }
  }

  /**
   * GET请求
   * 自动将config.data转换为URL查询参数
   */
  async get<T>(
    url: string,
    config?: Omit<RequestConfig, 'method' | 'url'>,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'GET', url })
  }

  /**
   * POST请求
   * @param data 请求体数据
   */
  async post<T, D = unknown>(
    url: string,
    data?: D,
    config?: Omit<RequestConfig, 'method' | 'url' | 'data'>,
  ): Promise<ApiResponse<T>> {
    return this.request<T, D>({ ...config, method: 'POST', url, data })
  }

  /**
   * PUT请求
   * @param data 请求体数据
   */
  async put<T, D = unknown>(
    url: string,
    data?: D,
    config?: Omit<RequestConfig, 'method' | 'url' | 'data'>,
  ): Promise<ApiResponse<T>> {
    return this.request<T, D>({ ...config, method: 'PUT', url, data })
  }

  /**
   * DELETE请求
   */
  async delete<T>(
    url: string,
    config?: Omit<RequestConfig, 'method' | 'url'>,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'DELETE', url })
  }
}
