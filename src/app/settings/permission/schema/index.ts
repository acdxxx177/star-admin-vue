import { z } from 'zod';

/**
 * 创建权限验证请求参数
 */
interface CreatPermissionParmsType {
  resource: string;
  action: string;
  description: string;
}

/**
 * 更新权限验证请求参数
 */
interface UpdatePermissionParmsType extends CreatPermissionParmsType {
  id: string;
}
// 创建权限的默认值
const defaultValue = { resource: '', action: '', description: '' };

/**
 * 创建权限请求验证模式
 */
export const createPermissionSchema = (value: CreatPermissionParmsType = defaultValue) => {
  return z.object({
    /** 资源类型 */
    resource: z
      .string({ required_error: '资源名不能为空', invalid_type_error: '资源名必须是字符串' })
      .min(2, '资源名长度至少2个字符')
      .max(50, '资源名长度最多50个字符')
      .default(value.resource),
    /** 操作类型 */
    action: z
      .string({ required_error: '操作类型不能为空', invalid_type_error: '操作类型必须是字符串' })
      .min(2, '操作类型长度至少2个字符')
      .max(50, '操作类型长度最多50个字符')
      .default(value.action),
    /** 权限描述 */
    description: z.string().max(200, '描述长度最多200个字符').optional().default(value.description),
  });
};

/**
 * 更新权限请求验证模式
 */
export const updatePermissionSchema = (value: UpdatePermissionParmsType) => {
  const { id, ...rest } = value;
  return createPermissionSchema(rest).extend({
    /** 权限ID */
    id: z.string().uuid().default(id),
  });
};

/**
 * 删除权限请求验证模式
 */
export const deletePermissionSchema = z.object({
  /** 权限ID */
  id: z.string().uuid(),
});

/**
 * 检查权限请求验证模式
 */
export const checkPermissionSchema = z.object({
  /** 资源类型 */
  resource: z.string(),
  /** 操作类型 */
  action: z.string(),
});

// 导出验证模式对应的类型定义
export type CreatePermissionDto = z.infer<ReturnType<typeof createPermissionSchema>>;
export type UpdatePermissionDto = z.infer<ReturnType<typeof updatePermissionSchema>>;
export type DeletePermissionDto = z.infer<typeof deletePermissionSchema>;
export type CheckPermissionDto = z.infer<typeof checkPermissionSchema>;
