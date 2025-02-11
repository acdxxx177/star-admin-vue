import type { RouteRecordRaw } from 'vue-router';
export default {
  path: 'permission',
  component: () => import('@/app/settings/permission/page/PermissionManagementPage.vue'),
  meta: {
    title: '权限管理',
    order: 3,
    nav: true,
  },
} as RouteRecordRaw;
