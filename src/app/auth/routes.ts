import type { RouteRecordRaw } from 'vue-router'
import LoginPage from './pages/LoginPage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: 'login',
    component: LoginPage,
    meta: {
      requiresAuth: false,
      layout: 'blank',
    },
  },
]

export default routes
