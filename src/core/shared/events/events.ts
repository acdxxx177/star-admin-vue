import type { HttpRequestEvent, HttpErrorEvent, AuthEvent, GlobalErrorEvent } from './'
/**
 * 事件定义(事件名称: 事件参数类型)
 */
export interface AppEvents {
  'http:request:start': HttpRequestEvent
  'http:request:end': HttpRequestEvent
  'http:request:error': HttpErrorEvent

  // 认证相关事件
  'auth:login:success': AuthEvent
  'auth:register:success': AuthEvent
  'auth:activate:success': AuthEvent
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
