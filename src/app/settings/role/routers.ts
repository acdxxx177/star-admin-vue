import type { RouteRecordRaw } from 'vue-router';
import { Users } from 'lucide-vue-next';

const routes: RouteRecordRaw = {
  path: 'users',
  // component: () => import('@/app/settings/role/page/RoleListPage.vue'),
  meta: {
    title: '角色管理',
    icon: Users,
    order: 2,
    nav: true,
  },
};

export default routes;
