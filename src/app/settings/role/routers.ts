import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw = {
  path: 'roles',
  component: () => import('@/app/settings/role/page/index.vue'),
  meta: {
    title: '角色管理',
    order: 2,
    nav: true,
  },
}

export default routes
