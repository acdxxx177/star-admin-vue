import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AuthState, LoginCredentials } from '../domain/types'
import { login as loginApi, refreshToken as refreshTokenApi } from '../api/auth'
import { PiniaAuthService } from '../service/authService'
import { eventHub, Events } from '@/core/shared/events'

export const useAuthStore = defineStore('auth', () => {
  const state = ref<AuthState>({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  })

  const getters = {
    accessToken: () => state.value.accessToken,
    refreshToken: () => state.value.refreshToken,
  }

  const login = async (credentials: LoginCredentials) => {
    // 调用登录接口
    const response = await loginApi(credentials)

    state.value.user = response.user
    state.value.accessToken = response.token
    state.value.isAuthenticated = true
  }

  const refreshToken = async () => {
    // 调用刷新token接口
    const response = await refreshTokenApi(state.value.refreshToken!)

    state.value.accessToken = response.token
    state.value.refreshToken = response.refreshToken
    return response
  }

  const logout = () => {
    state.value.user = null
    state.value.accessToken = null
    state.value.refreshToken = null
    state.value.isAuthenticated = false
    eventHub.emit(Events.AUTH_LOGOUT)
  }

  return {
    state,
    getters,
    login,
    refreshToken,
    logout,
    persist: true,
  }
})

export const authService = () => new PiniaAuthService()
