import {
  type Dependency,
  type Config,
  DependencyType,
} from '@/core/shared/components/ui/auto-form/interface'
import type { CreateRoleDto, UpdateRoleDto } from '../schema'
// 创建字段配置
export const useCreatFiled = (): Config<CreateRoleDto> => {
  return {
    name: {
      label: '角色名称',
      inputProps: {
        type: 'text',
        placeholder: '请输入角色名称',
      },
    },
    description: {
      label: '描述',
      inputProps: {
        type: 'text',
        placeholder: '请输入描述',
      },
    },
  }
}

// 更新字段配置
export const useUpdateFiled = (): Config<UpdateRoleDto> => {
  return {
    id: {
      label: 'ID',
    },
    ...useCreatFiled(),
  }
}

// 更新依赖配置
export const useUpdateDependencies = (): Dependency<UpdateRoleDto>[] => {
  return [
    {
      sourceField: 'id',
      type: DependencyType.HIDES,
      targetField: 'id',
      when: (_) => true,
    },
  ]
}
