import type { RouteRecordRaw } from 'vue-router';
import { Users } from 'lucide-vue-next';
export default {
  path: '/permission',
  redirect: '/permission/list',
  meta: {
    title: '权限管理',
    icon: Users,
    order: 2,
    nav: true,
  },
  children: [
    {
      path: 'list',
      name: 'PermissionListPage',
      component: () => import('@/app/permission/page/PermissionManagementPage.vue'),
      meta: {
        title: '权限列表',
        nav: true,
      },
    },
  ],
} as RouteRecordRaw;
