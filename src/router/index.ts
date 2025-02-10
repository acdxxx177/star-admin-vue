import { createRouter, createWebHistory } from 'vue-router';
import { setUpEventsRouter } from '@/router/event.router';
import { useAuthStore } from '@/app/auth/store/auth';
import MainLayout from '@/layouts/MainLayout.vue';
import DefaultLayout from '@/layouts/DefaultLayout.vue';
import type { RouteRecordRaw } from 'vue-router';
import DashBoardRoute from '@/app/dashboard/routes';
import UserRoute from '@/app/user/routes';
import SettingsRoute from '@/app/settings/routes';
import PermissionRoute from '@/app/permission/routers';

// 导入认证相关路由
import authRoutes from '@/app/auth/routes';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/',
    component: DefaultLayout,
    children: authRoutes,
  },
  // 需要认证的路由
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      // 仪表盘
      ...DashBoardRoute,
      // 用户管理
      UserRoute,
      // 权限管理
      PermissionRoute,
      // 系统设置
      SettingsRoute,
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 导航守卫
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);

  // 需要认证但未登录时重定向到登录页
  if (requiresAuth && !authStore.state.isAuthenticated) {
    next({
      path: '/login',
      query: { redirect: to.fullPath },
    });
  } else {
    next();
  }
});

// 注册路由事件
setUpEventsRouter(router);

export default router;
