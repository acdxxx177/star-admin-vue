import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLayoutStore = defineStore('layout', () => {
  // 控制侧边栏展开/收起状态
  const isSidebarCollapsed = ref(false)
  // 控制移动端侧边栏显示状态
  const isMobileNavOpen = ref(false)
  // 侧边栏过渡状态
  const isTransitioning = ref(false)

  // 设置侧边栏状态
  const setSidebarCollapsed = (value: boolean) => {
    isSidebarCollapsed.value = value
  }

  // 切换侧边栏状态并返回 Promise
  const toggleSidebar = () => {
    if (isTransitioning.value) {
      return Promise.reject('Transition in progress')
    }

    isTransitioning.value = true
    isSidebarCollapsed.value = !isSidebarCollapsed.value

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        isTransitioning.value = false
        resolve()
      }, 300) // 与 CSS 过渡时间相匹配
    })
  }

  // 切换移动端导航状态
  const toggleMobileNav = () => {
    isMobileNavOpen.value = !isMobileNavOpen.value
  }

  // 关闭移动端导航
  const closeMobileNav = () => {
    isMobileNavOpen.value = false
  }

  return {
    isSidebarCollapsed,
    isMobileNavOpen,
    isTransitioning,
    setSidebarCollapsed,
    toggleSidebar,
    toggleMobileNav,
    closeMobileNav,
  }
})
