<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">用户管理</h1>
    <SearchBar @search="handleSearch" />
    <UserTable :data="data" @update:disabled="changeDisabled" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import UserTable from '../components/UserTable.vue'
import type { User } from '../types'
import { getUserList, disableUser } from '../api'

const data = ref<User[]>([])

onMounted(() => {
  getUserList({ page: 1, pageSize: 10 }).then((res) => {
    data.value = res.list
  })
})

const handleSearch = (keyword: string) => {
  getUserList({ page: 1, pageSize: 10, keyword }).then((res) => {
    data.value = res.list
  })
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
