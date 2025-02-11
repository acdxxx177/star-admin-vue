import type { CreatePermissionDto, UpdatePermissionDto } from '../schema/index';
import {
  type Dependency,
  type Config,
  DependencyType,
} from '@/core/shared/components/ui/auto-form/interface';

/**
 * 创建权限的表单字段
 * @returns 创建权限的表单字段
 */
export const useCreatFiled = (): Config<CreatePermissionDto> => {
  return {
    resource: {
      label: '资源名称',
      inputProps: {
        type: 'text',
        placeholder: '请输入资源名称',
      },
    },
    action: {
      label: '操作类型',
      inputProps: {
        type: 'text',
        placeholder: '请输入操作类型',
      },
    },
    description: {
      label: '描述',
      inputProps: {
        type: 'text',
        placeholder: '请输入描述',
      },
    },
  };
};

/**
 * 更新权限的表单字段
 * @returns 更新权限的表单字段
 */
export const useUpdateFiled = (): Config<UpdatePermissionDto> => {
  return {
    id: {
      label: 'ID',
    },
    resource: {
      label: '资源名称',
      inputProps: {
        type: 'text',
        placeholder: '请输入资源名称',
      },
    },
    action: {
      label: '操作类型',
      inputProps: {
        type: 'text',
        placeholder: '请输入操作类型',
      },
    },
    description: {
      label: '描述',
      inputProps: {
        type: 'text',
        placeholder: '请输入描述',
      },
    },
  };
};

/**
 * AutoFrom更新权限时隐藏ID
 * @returns 更新权限的依赖
 */
export const useUpdateDependencies = (): Dependency<UpdatePermissionDto>[] => {
  return [
    {
      sourceField: 'id',
      type: DependencyType.HIDES,
      targetField: 'id',
      when: (_) => true,
    },
  ];
};
