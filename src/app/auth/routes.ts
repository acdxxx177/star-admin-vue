import type { RouteRecordRaw } from 'vue-router'
import LoginPage from './pages/LoginPage.vue'
import RegisterPage from './pages/RegisterPage.vue'
import ActivatePage from './pages/ActivatePage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: 'login',
    component: LoginPage,
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: 'register',
    component: RegisterPage,
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: 'activate/:id',
    component: ActivatePage,
    meta: {
      requiresAuth: false,
    },
    props: true,
  },
]

export default routes
