type EventHandler<T = any> = (payload: T) => void

/**
 * 事件中心
 */
class EventHub {
  private events: Record<string, EventHandler[]> = {}

  // 订阅事件（泛型支持）
  on<T = void>(event: string, handler: EventHandler<T>): void {
    if (!this.events[event]) {
      this.events[event] = []
    }
    this.events[event].push(handler)
  }

  // 取消订阅
  off<T = void>(event: string, handler: EventHandler<T>): void {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((h) => h !== handler)
    }
  }

  // 发布事件（泛型支持）
  emit<T = void>(event: string, payload?: T): void {
    if (this.events[event]) {
      this.events[event].forEach((handler) => handler(payload))
    }
  }

  // 清空事件
  clear(): void {
    this.events = {}
  }
}

export const eventHub = new EventHub()
