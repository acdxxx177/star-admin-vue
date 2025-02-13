import type { RouteRecordRaw } from 'vue-router'
import { Settings } from 'lucide-vue-next'
import { default as Users } from './user/routes'
import { default as Permission } from './permission/routers'
import { default as Role } from './role/routers'

const routes: RouteRecordRaw = {
  path: 'settings',
  redirect: '/settings/general',
  meta: {
    title: '系统设置',
    icon: Settings,
    order: 3,
    nav: true,
  },
  children: [Users, Role, Permission],
}

export default routes
