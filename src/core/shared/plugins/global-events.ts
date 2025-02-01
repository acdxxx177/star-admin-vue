// src/core/services/toast-service.ts
import { createApp, h, type App } from 'vue'
import { Toaster, useToast } from '@/core/shared/components/ui/toast'

export type ToastType = ReturnType<typeof useToast>['toast']
export type Callbacks = (toast: ToastType) => void

let toastApp: App | null = null

export const initToastService = (callbacks: Callbacks[]) => {
  if (!toastApp) {
    // 创建独立实例
    toastApp = createApp({
      setup() {
        // 定义
        const { toast } = useToast()
        // 回调
        callbacks.forEach((callback) => callback(toast))
      },
      render() {
        return h(Toaster)
      },
    })

    // 挂载到独立 DOM 节点
    const mountPoint = document.createElement('div')
    mountPoint.id = 'toast-service'
    document.body.appendChild(mountPoint)

    toastApp.mount('#toast-service')
  }
  return toastApp
}

export const destroyToastService = () => {
  if (toastApp) {
    toastApp.unmount()
    document.getElementById('toast-service')?.remove()
    toastApp = null
  }
}
