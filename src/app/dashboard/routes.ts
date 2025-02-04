import type { RouteRecordRaw } from 'vue-router';
import { LayoutDashboard } from 'lucide-vue-next';

const routes: RouteRecordRaw[] = [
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
];

export default routes;
