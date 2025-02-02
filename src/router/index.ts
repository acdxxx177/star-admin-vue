import { createRouter, createWebHistory } from 'vue-router';
import { setUpEventsRouter } from '@/router/event.router';
import { useAuthStore } from '@/app/auth/store/auth';
import MainLayout from '@/layouts/MainLayout.vue';
import DefaultLayout from '@/layouts/DefaultLayout.vue';
import { LayoutDashboard, Settings, Users } from 'lucide-vue-next';
import type { RouteRecordRaw } from 'vue-router';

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
      {
        path: 'dashboard',
        name: 'DashboardPage',
        component: () => import('@/app/dashboard/pages/DashboardPage.vue'),
        meta: {
          title: '仪表盘',
          icon: LayoutDashboard,
          order: 1,
          nav: true,
        },
      },
      // 用户管理
      {
        path: 'users',
        redirect: '/users/list',
        meta: {
          title: '用户管理',
          icon: Users,
          order: 2,
          nav: true,
        },
        children: [
          {
            path: 'list',
            name: 'UserListPage',
            component: () => import('@/app/user/pages/UserListPage.vue'),
            meta: {
              title: '用户列表',
              nav: true,
            },
          },
          {
            path: 'roles',
            name: 'RoleListPage',
            component: () => import('@/app/user/pages/RoleListPage.vue'),
            meta: {
              title: '角色管理',
              nav: true,
            },
          },
        ],
      },
      // 系统设置
      {
        path: 'settings',
        redirect: '/settings/general',
        meta: {
          title: '系统设置',
          icon: Settings,
          order: 3,
          nav: true,
        },
        children: [
          {
            path: 'general',
            name: 'GeneralSettingPage',
            component: () => import('@/app/settings/pages/GeneralSettingPage.vue'),
            meta: {
              title: '基本设置',
              nav: true,
            },
          },
          {
            path: 'security',
            name: 'SecuritySettingPage',
            component: () => import('@/app/settings/pages/SecuritySettingPage.vue'),
            meta: {
              title: '安全设置',
              nav: true,
            },
          },
        ],
      },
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
