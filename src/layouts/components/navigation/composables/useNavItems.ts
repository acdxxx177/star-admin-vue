import type { NavItem } from '../types/navigation'
import type { RouteRecordRaw } from 'vue-router'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

export const useNavItems = () => {
  const router = useRouter()

  // 从路由配置生成导航菜单
  const navItems = computed(() => {
    // 获取需要认证的路由
    const authenticatedRoutes = router.options.routes.find(
      (route) => route.path === '/' && route.meta?.requiresAuth,
    )

    if (!authenticatedRoutes?.children) return []

    // 过滤并排序导航项
    return filterAndSortNavItems(authenticatedRoutes.children)
  })

  // 过滤和排序导航项
  const filterAndSortNavItems = (routes: RouteRecordRaw[]): NavItem[] => {
    return routes
      .filter((route) => route.meta?.nav) // 只显示设置了nav的路由
      .sort((a, b) => Number(a.meta?.order || 0) - Number(b.meta?.order || 0)) // 按order排序
      .map((route) => ({
        title: route.meta?.title as string,
        icon: route.meta?.icon,
        path: route.path,
        children: route.children ? filterAndSortNavItems(route.children) : undefined,
      }))
  }

  return { navItems }
}
