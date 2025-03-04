<template>
  <!-- 桌面端导航 -->
  <nav class="hidden md:flex flex-col h-full border-r transition-all duration-300 bg-muted"
    :class="[isSidebarCollapsed ? 'w-16' : 'w-64']">
    <div class="p-4 flex items-center" :class="{ 'justify-center': isSidebarCollapsed }">
      <span v-if="!isSidebarCollapsed" class="text-xl font-semibold">
        Star Admin
      </span>
    </div>

    <div class="flex-1 overflow-auto mx-2">
      <template v-for="item in navItems" :key="item.path">
        <!-- 带子菜单的项目 -->
        <template v-if="item.children?.length">
          <!-- 展开状态显示Collapsible -->
          <Collapsible v-if="!isSidebarCollapsed" v-slot="{ open }">
            <CollapsibleTrigger
              class="flex items-center w-full my-0.5 px-4 py-2 cursor-pointer rounded-md hover:bg-slate-400"
              :class="{ 'bg-primary text-primary-foreground': !open && isRouteActive(item.path) }">
              <component v-if="item.icon" :is="item.icon" class="size-5 mr-2" />
              <span class="flex-1">{{ item.title }}</span>
              <ChevronDown class="h-4 w-4 transition-transform duration-200" :class="{ 'rotate-180': open }" />
            </CollapsibleTrigger>
            <CollapsibleContent class="border-l border-slate-200 ml-6 pl-2">
              <div v-for="child in item.children" :key="child.path"
                class="flex items-center my-0.5 px-4 py-2 cursor-pointer rounded-md hover:bg-slate-400"
                :class="{ 'bg-primary text-primary-foreground': isRouteActive(item.path + '/' + child.path) }"
                @click="navigateTo(item.path + '/' + child.path)">
                <component v-if="child.icon" :is="child.icon" class="size-5 mr-2" />
                <span>{{ child.title }}</span>
              </div>
            </CollapsibleContent>
          </Collapsible>
          <!-- 折叠状态显示DropdownMenu -->
          <DropdownMenu v-else>
            <DropdownMenuTrigger
              class="flex items-center justify-center w-full px-4 py-2 cursor-pointer rounded-md hover:bg-slate-400"
              :class="{ 'bg-primary text-primary-foreground': isRouteActive(item.path) }">
              <component v-if="item.icon" :is="item.icon" class="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" class="w-48">
              <DropdownMenuItem v-for="child in item.children" :key="child.path"
                :class="{ 'bg-primary text-primary-foreground': isRouteActive(item.path + '/' + child.path) }"
                @click="navigateTo(item.path + '/' + child.path)">
                <component v-if="child.icon" :is="child.icon" class="size-5 mr-2" />
                {{ child.title }}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </template>

        <!-- 无子菜单的项目 -->
        <div v-else class="flex items-center my-0.5 px-4 py-2 cursor-pointer rounded-md hover:bg-slate-400" :class="[
          { 'bg-primary text-primary-foreground': isRouteActive(item.path) },
          { 'justify-center': isSidebarCollapsed }
        ]" @click="handleMenuItemClick(item)">
          <component v-if="item.icon" :is="item.icon" class="size-5" />
          <span v-if="!isSidebarCollapsed" class="ml-2">
            {{ item.title }}
          </span>
        </div>
      </template>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import type { NavItem } from './types/navigation'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/core/shared/components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/core/shared/components/ui/dropdown-menu'
import { useNavigation } from './composables/useNavigation'
import { useNavItems } from './composables/useNavItems'
import { ChevronDown } from 'lucide-vue-next'

defineProps<{
  isSidebarCollapsed: boolean
}>()

const { isRouteActive, navigateTo } = useNavigation()
const { navItems } = useNavItems()

const handleMenuItemClick = (item: NavItem) => {
  navigateTo(item.path)
}

</script>
