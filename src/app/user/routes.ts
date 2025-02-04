import type { RouteRecordRaw } from 'vue-router';
import { Users } from 'lucide-vue-next';

const routes: RouteRecordRaw = {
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
};

export default routes;
