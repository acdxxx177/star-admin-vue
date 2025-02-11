import type { RouteRecordRaw } from 'vue-router';
import { Users } from 'lucide-vue-next';

const routes: RouteRecordRaw = {
  path: 'users',
  component: () => import('@/app/settings/user/page/index.vue'),
  meta: {
    title: '用户管理',
    icon: Users,
    order: 1,
    nav: true,
  },
};

export default routes;
