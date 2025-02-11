<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">用户管理</h1>
    <SearchBar @search="handleSearch" />
    <UserTable :data="data" @update:disabled="changeDisabled" v-bind:current-page="currentPage"
      v-model:page-size="pageSize" v-model:total="total" @page-change="changePage" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import UserTable from '../components/UserTable.vue'
import type { User } from '../types'
import { getUserList, disableUser } from '../api'

const data = ref<User[]>([])

const currentPage = ref<number>(1)
const pageSize = ref<number>(10)
const total = ref<number>(0)
const keyword = ref<string>('')


const fetchUserList = () => {
  getUserList({ page: currentPage.value, pageSize: pageSize.value, keyword: keyword.value }).then((res) => {
    data.value = res.list
    total.value = res.total
    currentPage.value = res.page
    pageSize.value = res.pageSize
  })
}

onMounted(() => {
  fetchUserList()
})

const handleSearch = (keyword1: string) => {
  keyword.value = keyword1
  fetchUserList()
}

const changePage = (page: number) => {
  currentPage.value = page
  fetchUserList()
}

const changeDisabled = async (id: string, disabled: boolean, resolve: (user: User) => void) => {
  const user = await disableUser(id, disabled)
  if (!user) {
    throw new Error('更新用户失败')
  }
  const index = data.value.findIndex((item) => item.id === id)
  if (index !== -1) {
    data.value[index] = user
    resolve(user)
  }
}
</script>
