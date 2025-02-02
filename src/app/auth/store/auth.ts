import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
  AuthState,
  LoginCredentials,
  RegisterCredentials,
  ActivateCredentials,
} from '../domain/types';
import {
  login as loginApi,
  register as registerApi,
  refreshToken as refreshTokenApi,
  activate as activateApi,
} from '../api/auth';
import { PiniaAuthService } from '../service/authService';
import { eventHub, Events } from '@/core/shared/events';

export const useAuthStore = defineStore('auth', () => {
  const state = ref<AuthState>({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  });

  const getters = {
    accessToken: () => state.value.accessToken,
    refreshToken: () => state.value.refreshToken,
    getUser: () => state.value.user,
  };

  const login = async (credentials: LoginCredentials) => {
    // 调用登录接口
    try {
      const response = await loginApi(credentials);
      state.value.user = response.user;
      state.value.accessToken = response.token;
      state.value.isAuthenticated = true;
      // 触发登录成功事件
      eventHub.emit(Events.AUTH_LOGIN_SUCCESS, {
        user: response.user,
        token: response.token,
        timestamp: Date.now(),
      });
    } catch (error) {
      throw error instanceof Error ? error : new Error('注册失败');
    }
  };

  const refreshToken = async () => {
    // 调用刷新token接口
    const response = await refreshTokenApi(state.value.refreshToken!);

    state.value.accessToken = response.token;
    state.value.refreshToken = response.refreshToken;
    return response;
  };

  const logout = () => {
    state.value.user = null;
    state.value.accessToken = null;
    state.value.refreshToken = null;
    state.value.isAuthenticated = false;
    eventHub.emit(Events.AUTH_LOGOUT);
  };

  const register = async (credentials: RegisterCredentials) => {
    try {
      // 调用注册接口
      const response = await registerApi(credentials);
      // 触发注册成功事件
      eventHub.emit(Events.AUTH_REGISTER_SUCCESS, {
        user: response.user,
        userId: response.user.id,
        timestamp: Date.now(),
      });
      return response;
    } catch (error) {
      throw error instanceof Error ? error : new Error('注册失败');
    }
  };

  const activate = async (credentials: ActivateCredentials) => {
    try {
      // 调用激活接口
      const response = await activateApi(credentials);

      // 触发激活成功事件
      eventHub.emit(Events.AUTH_ACTIVATE_SUCCESS, {
        userId: response.user.id,
        user: response.user,
        timestamp: Date.now(),
      });

      return response;
    } catch (error) {
      throw error instanceof Error ? error : new Error('激活失败');
    }
  };

  return {
    state,
    getters,
    login,
    register,
    activate,
    refreshToken,
    logout,
    persist: true,
  };
});

export const authService = () => new PiniaAuthService();
