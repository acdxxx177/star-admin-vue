import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/app/auth/store/auth'
import { eventHub, Events } from '@/core/shared/events'

// 导入路由模块
import authRoutes from '@/app/auth/routes'

const routes: RouteRecordRaw[] = [
  {
    path: '/auth',
    children: authRoutes,
  },
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/dashboard',
    component: () => import('../app/dashboard/pages/DashboardPage.vue'),
    meta: {
      requiresAuth: true,
      layout: 'main',
    },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 导航守卫
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)

  if (requiresAuth && !authStore.state.isAuthenticated) {
    next({
      path: '/auth/login',
      query: { redirect: to.fullPath },
    })
  } else if (to.path === '/auth/login' && authStore.state.isAuthenticated) {
    next('/dashboard')
  } else {
    next()
  }
})

// 监听用户登出事件
eventHub.on(Events.AUTH_LOGOUT, () => {
  router.push('/auth/login')
})

// 监听用户登录成功事件
eventHub.on(Events.AUTH_LOGIN_SUCCESS, () => {
  router.push('/dashboard')
})

// 监听用户注册成功事件
eventHub.on(Events.AUTH_REGISTER_SUCCESS, ({ userId }) => {
  router.push('/auth/activate/' + userId)
})

// 监听用户激活成功事件
eventHub.on(Events.AUTH_ACTIVATE_SUCCESS, () => {
  router.push('/auth/login')
})

export default router
