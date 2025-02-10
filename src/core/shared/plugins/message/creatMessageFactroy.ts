import { eventHub, Events } from '@/core/shared/events';
import { type ToastType, type Callbacks } from '../global-events';
import { cleanupCallbacks } from './';
type MessageHandlerConfig = {
  event: Events;
  title: string;
  getDescription: (eventData?: any) => string;
  variant?: 'default' | 'destructive';
};

/**
 * 创建认证事件处理器工厂函数
 * @param config 事件配置对象
 * @returns 返回可注入 toast 的事件处理器
 */
export const createMessageHandler = ({
  event,
  title,
  getDescription,
  variant = 'default',
}: MessageHandlerConfig): Callbacks => {
  return (toast: ToastType) => {
    const handler = (eventData: unknown) => {
      toast({
        title,
        description: getDescription(eventData),
        variant,
      });
    };

    eventHub.on(event, handler);
    cleanupCallbacks.push(() => eventHub.off(event, handler));
  };
};
