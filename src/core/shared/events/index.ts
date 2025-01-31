import type { EventName, EventPayload } from './events'
import type { LoginResponse } from '@/app/auth/domain/types'

type EventCallback<T = any> = (...args: T[]) => void

export class EventHub {
  private events: Map<string, Set<EventCallback>> = new Map()

  /**
   * 注册事件监听器
   */
  on<T extends EventName>(event: T, callback: (payload: EventPayload<T>) => void): void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set())
    }
    this.events.get(event)!.add(callback)
  }

  /**
   * 移除事件监听器
   */
  off<T extends EventName>(event: T, callback: (payload: EventPayload<T>) => void): void {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.delete(callback)
      if (callbacks.size === 0) {
        this.events.delete(event)
      }
    }
  }

  /**
   * 触发事件
   */
  emit<T extends EventName>(event: T, args?: EventPayload<T>): void {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.forEach((callback) => {
        try {
          callback(args)
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error(`Error in event handler for ${event}:`, error)
        }
      })
    }
  }

  /**
   * 只监听一次事件
   */
  once<T extends EventName>(event: T, callback: (payload: EventPayload<T>) => void): void {
    const wrapper = (args: EventPayload<T>) => {
      callback(args)
      this.off(event, wrapper)
    }
    this.on(event, wrapper)
  }

  /**
   * 清除所有事件监听器
   */
  clear(): void {
    this.events.clear()
  }
}

// 创建全局事件中心实例
export const eventHub = new EventHub()

// 定义事件名称常量
export const enum Events {
  // HTTP相关事件
  HTTP_REQUEST_START = 'http:request:start',
  HTTP_REQUEST_END = 'http:request:end',
  HTTP_REQUEST_ERROR = 'http:request:error',

  // 认证相关事件
  AUTH_LOGIN_SUCCESS = 'auth:login:success',
  AUTH_REGISTER_SUCCESS = 'auth:register:success',
  AUTH_ACTIVATE_SUCCESS = 'auth:activate:success',
  AUTH_LOGOUT = 'auth:logout',
  AUTH_TOKEN_EXPIRED = 'auth:token:expired',
  AUTH_UNAUTHORIZED = 'auth:unauthorized',

  // 全局状态事件
  GLOBAL_LOADING_START = 'global:loading:start',
  GLOBAL_LOADING_END = 'global:loading:end',
  GLOBAL_ERROR = 'global:error',
}

// 定义事件载荷类型
export interface HttpRequestEvent {
  url: string
  method: string
  timestamp: number
}

export interface HttpErrorEvent {
  url: string
  method: string
  error: unknown
  timestamp: number
}

export interface AuthEvent {
  timestamp: number
  userId?: string
  token?: string
  user?: LoginResponse['user']
}

export interface GlobalErrorEvent {
  code: string | number
  message: string
  details?: unknown
  timestamp: number
}
