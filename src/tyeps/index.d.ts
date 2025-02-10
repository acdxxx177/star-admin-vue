import 'vue-router';
import type { z } from 'zod';
import type { ZodObjectOrWrapped } from '@/core/shared/components/ui/auto-form/utils';
import type { Dependency, Config } from '@/core/shared/components/ui/auto-form/interface';

declare module 'vue-router' {
  interface RouteMeta {
    // 标题
    title?: string;
    // 是否在导航栏中显示
    nav?: boolean;
    // 是否认证
    requiresAuth?: boolean;
    // 图标
    icon?: any;
    // 排序
    order?: number;
  }
}

// 为了确保这个文件被当作一个模块，添加至少一个 `export` 声明
export {};
