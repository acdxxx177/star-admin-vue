<template>
  <Sheet v-model:open="openSheet">
    <SheetContent side="left" class="w-64 p-0">
      <nav class="flex flex-col h-full">
        <div class="p-4 text-xl font-semibold">Star Admin</div>
        <div class="flex-1 overflow-auto">
          <template v-for="item in navItems" :key="item.path">
            <!-- 带子菜单的项目 -->
            <Collapsible v-if="item.children?.length" v-slot="{ open }">
              <CollapsibleTrigger class="flex items-center w-full px-4 py-2 cursor-pointer hover:bg-secondary"
                :class="{ 'bg-primary text-primary-foreground': !open && isRouteActive(item.path) }">
                <component v-if="item.icon" :is="item.icon" class="h-5 w-5 mr-2" />
                <span class="flex-1">{{ item.title }}</span>
                <ChevronDown class="h-4 w-4 transition-transform duration-200" :class="{ 'rotate-180': open }" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div v-for="child in item.children" :key="child.path"
                  class="flex items-center pl-8 pr-4 py-2 cursor-pointer hover:bg-secondary"
                  :class="{ 'bg-primary text-primary-foreground': isRouteActive(item.path + '/' + child.path) }"
                  @click="navigateTo(item.path + '/' + child.path)">
                  <component v-if="child.icon" :is="child.icon" class="h-4 w-4 mr-2" />
                  <span>{{ child.title }}</span>
                </div>
              </CollapsibleContent>
            </Collapsible>

            <!-- 无子菜单的项目 -->
            <div v-else class="flex items-center px-4 py-2 cursor-pointer hover:bg-secondary"
              :class="{ 'bg-primary text-primary-foreground': isRouteActive(item.path) }"
              @click="handleMenuItemClick(item)">
              <component v-if="item.icon" :is="item.icon" class="h-5 w-5 mr-2" />
              <span>{{ item.title }}</span>
            </div>
          </template>
        </div>
      </nav>
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
import type { NavItem } from './types/navigation'
import { Sheet, SheetContent } from '@/core/shared/components/ui/sheet'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/core/shared/components/ui/collapsible'
import { useNavigation } from './composables/useNavigation'
import { useNavItems } from './composables/useNavItems'
import { ChevronDown } from 'lucide-vue-next'

const { isRouteActive, navigateTo } = useNavigation()
const { navItems } = useNavItems()

const openSheet = defineModel<boolean>('openSheet', { required: true })
const handleMenuItemClick = (item: NavItem) => {
  navigateTo(item.path)
  openSheet.value = false
}

</script>
