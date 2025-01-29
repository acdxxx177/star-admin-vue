import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/app/auth/store/auth'
import { eventHub, Events } from '@/core/shared/events'

// 未登录被拦截的路由
let savePath = ''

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
    },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 导航守卫
router.beforeEach((to, from, next) => {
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

eventHub.on(Events.AUTH_LOGOUT, () => {
  router.push('/auth/login')
})

eventHub.on(Events.AUTH_LOGIN_SUCCESS, () => {
  router.push(savePath && '/dashboard')
})

export default router
