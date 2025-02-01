import type { Router } from 'vue-router'
import { eventHub, Events } from '@/core/shared/events'

export function setUpEventsRouter(router: Router) {
  // 监听用户登出事件
  eventHub.on(Events.AUTH_LOGOUT, () => {
    router.push('/login')
  })

  // 监听用户登录成功事件
  eventHub.on(Events.AUTH_LOGIN_SUCCESS, () => {
    router.push('/dashboard')
  })

  // 监听用户注册成功事件
  eventHub.on(Events.AUTH_REGISTER_SUCCESS, ({ userId }) => {
    router.push('/activate/' + userId)
  })

  // 监听用户激活成功事件
  eventHub.on(Events.AUTH_ACTIVATE_SUCCESS, () => {
    router.push('/login')
  })
}
