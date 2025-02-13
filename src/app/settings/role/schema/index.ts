import { z } from 'zod'
import type { CreatRoleRequstType, UpdateRoleRequstType } from '../types'

// 默认值
const defaultValue: CreatRoleRequstType = {
  name: '',
  description: '',
}

// 创建角色的验证规则
export const createRoleSchema = (value: CreatRoleRequstType = defaultValue) =>
  z.object({
    name: z
      .string()
      .min(1, '角色名称不能为空')
      .max(50, '角色名称不能超过50个字符')
      .default(value.name),
    description: z.string().optional().default(value.description),
  })

// 更新角色的验证规则
export const updateRoleSchema = (value: UpdateRoleRequstType) => {
  const { id, ...rest } = value
  return createRoleSchema(rest).extend({
    /** 角色ID */
    id: z.string().uuid().default(id),
  })
}

// 导出类型
export type CreateRoleDto = z.infer<ReturnType<typeof createRoleSchema>>
export type UpdateRoleDto = z.infer<ReturnType<typeof updateRoleSchema>>
