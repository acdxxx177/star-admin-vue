import type { App } from 'vue';
import { Events, type AuthEvent } from '@/core/shared/events';
import { initToastService, destroyToastService, type Callbacks } from '../global-events';
import { createMessageHandler } from './creatMessageFactroy';
// 销毁监听收集
export const cleanupCallbacks: (() => void)[] = [];

// 注册消息全局插件
export const GlobalToastEventsPlugin = {
  install(app: App) {
    // 回调列表
    const Callbacks: Callbacks[] = [
      // 登录成功回调
      createMessageHandler({
        event: Events.AUTH_LOGIN_SUCCESS,
        title: '登录成功!!!',
        getDescription: ({ user }: AuthEvent) => `欢迎${user?.name}`,
      }),
      // 退出登录回调
      createMessageHandler({
        event: Events.AUTH_LOGOUT,
        title: '退出登录',
        getDescription: () => '你已退出登录!!',
      }),
      // 注册成功回调
      createMessageHandler({
        event: Events.AUTH_REGISTER_SUCCESS,
        title: '注册成功',
        getDescription: () => '欢迎加入我们!!',
      }),
      // 激活成功回调
      createMessageHandler({
        event: Events.AUTH_ACTIVATE_SUCCESS,
        title: '激活成功',
        getDescription: () => '账号已激活!!',
      }),
      // 全局错误回调
      createMessageHandler({
        event: Events.GLOBAL_ERROR,
        title: '错误',
        getDescription: ({ message }) => message,
      }),
    ];
    // 初始化独立实例
    initToastService(Callbacks);

    // 应用卸载时清理
    const originalUnmount = app.unmount;
    app.unmount = () => {
      cleanupCallbacks.forEach((clean) => clean());
      destroyToastService();
      originalUnmount();
    };
  },
};
