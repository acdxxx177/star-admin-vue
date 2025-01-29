import type { LoginResponse } from '@/app/auth/domain/types'
/**
 * 事件定义(事件名称: 事件参数类型)
 */
export interface AppEvents {
  'http:request:start': HttpRequestEvent
  'http:request:end': HttpRequestEvent
  'http:request:error': HttpErrorEvent

  // 认证相关事件
  'auth:login:success': AuthEvent
  'auth:logout': AuthEvent
  'auth:token:expired': AuthEvent
  'auth:unauthorized': AuthEvent

  // 全局状态事件
  'global:loading:start': undefined
  'global:loading:end': undefined
  'global:error': GlobalErrorEvent
  // 添加更多事件类型...
}

// 事件名类型
export type EventName = keyof AppEvents

// 事件 payload 类型
export type EventPayload<T extends EventName> = AppEvents[T]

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
