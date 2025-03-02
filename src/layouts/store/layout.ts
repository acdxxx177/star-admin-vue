import { defineStore } from 'pinia'
import type { TabPageType } from '../types'
import type { ThemeName } from '@/core/shared/components/layout/themes/index'

export const useLayoutStore = defineStore('layout', {
  state: () => ({
    // 控制侧边栏展开/收起状态
    isSidebarCollapsed: false,
    // 控制移动端侧边栏显示状态
    isMobileNavOpen: false,
    // 侧边栏过渡状态
    isTransitioning: false,
    // 任务栏页面列表
    tabsPage: [] as TabPageType[],
    // 是否暗黑模式
    isDarkMode: false,
    // 主题颜色
    theme: 'zinc' as ThemeName,
    // 边框圆角
    radius: 0.5,
  }),
  getters: {
    // 当前侧边栏状态
    getSidebarCollapsed: (state) => state.isSidebarCollapsed,
    // 当前移动端导航状态
    getMobileNavOpen: (state) => state.isMobileNavOpen,
    // 任务栏页面列表
    getTabsPage: (state) => state.tabsPage,
    // 是否暗黑模式
    getDarkMode: (state) => state.isDarkMode,
    // 主题颜色
    getTheme: (state) => state.theme,
    // 边框圆角
    getRadius: (state) => state.radius,
  },
  actions: {
    // 设置侧边栏状态
    setSidebarCollapsed(value: boolean) {
      this.isSidebarCollapsed = value
    },
    // 切换侧边栏状态并返回 Promise
    toggleSidebar() {
      if (this.isTransitioning) {
        return Promise.reject('Transition in progress')
      }

      this.isTransitioning = true
      this.isSidebarCollapsed = !this.isSidebarCollapsed

      return new Promise<void>((resolve) => {
        setTimeout(() => {
          this.isTransitioning = false
          resolve()
        }, 300) // 与 CSS 过渡时间相匹配
      })
    },
    // 切换移动端导航状态
    toggleMobileNav() {
      this.isMobileNavOpen = !this.isMobileNavOpen
    },

    // 关闭移动端导航
    closeMobileNav() {
      this.isMobileNavOpen = false
    },

    // 添加任务栏页面
    addTabPage(tab: TabPageType) {
      const index = this.tabsPage.findIndex((item) => item.path === tab.path)
      if (index === -1) {
        this.tabsPage.push(tab)
      }
    },

    // 移除任务栏页面
    removeTabPage(path: string) {
      const index = this.tabsPage.findIndex((item) => item.path === path)
      if (index !== -1) {
        this.tabsPage.splice(index, 1)
      }
    },

    // 切换暗黑模式
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode
    },
    // 设置主题颜色
    setTheme(theme: ThemeName) {
      this.theme = theme
    },
    setRadius(radius: number) {
      this.radius = radius
    },
  },
})
