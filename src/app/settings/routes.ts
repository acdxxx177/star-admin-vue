import type { RouteRecordRaw } from 'vue-router';
import { Settings } from 'lucide-vue-next';

const routes: RouteRecordRaw = {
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
};

export default routes;
