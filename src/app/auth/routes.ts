import type { RouteRecordRaw } from 'vue-router'
import LoginPage from './pages/LoginPage.vue'
import RegisterPage from './pages/RegisterPage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: 'login',
    component: LoginPage,
    meta: {
      requiresAuth: false,
      layout: 'blank',
    },
  },
  {
    path: 'register',
    component: RegisterPage,
    meta: {
      requiresAuth: false,
      layout: 'blank',
    },
  },
]

export default routes
