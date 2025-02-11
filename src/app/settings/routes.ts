import type { RouteRecordRaw } from 'vue-router';
import { Settings } from 'lucide-vue-next';
import { default as Users } from './user/routes';
import { default as Permission } from './permission/routers';

const routes: RouteRecordRaw = {
  path: 'settings',
  redirect: '/settings/general',
  meta: {
    title: '系统设置',
    icon: Settings,
    order: 3,
    nav: true,
  },
  children: [Users, Permission],
};

export default routes;
