import { useRoute, useRouter } from 'vue-router'

export const useNavigation = () => {
  const router = useRouter()
  const route = useRoute()

  // 判断路由是否激活
  const isRouteActive = (path: string) => {
    const fullPath = path.startsWith('/') ? path : `/${path}`
    return route.path.startsWith(fullPath)
  }

  // 导航到指定路由
  const navigateTo = (path: string) => {
    // 如果路径不是以/开头，添加/
    const fullPath = path.startsWith('/') ? path : `/${path}`
    router.push(fullPath)
  }

  return { isRouteActive, navigateTo }
}
