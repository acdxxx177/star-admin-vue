import * as z from 'zod'

export const loginSchema = z.object({
  // 用户名,必须是英文、数字、下划线、中划线、点,长度4~20
  username: z
    .string({
      // eslint-disable-next-line @typescript-eslint/naming-convention
      required_error: '用户名不能为空',
      // eslint-disable-next-line @typescript-eslint/naming-convention
      invalid_type_error: '用户名必须是字符串',
    })
    .regex(/^[a-zA-Z0-9_\-.]+$/, '用户名必须是英文、数字、下划线、中划线、点')
    .min(4, '用户名长度至少4个字符')
    .max(20, '用户名长度最多20个字符'),
  // 密码,必须包含大小写字母、数字、特殊字符,长度8~30
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/,
      '密码必须包含大小写字母、数字、特殊字符,长度8~30',
    )
    .min(8, '密码长度至少8个字符')
    .max(30, '密码长度最多30个字符'),
})

export type LoginFormData = z.infer<typeof loginSchema>
