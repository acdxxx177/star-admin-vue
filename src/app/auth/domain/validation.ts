import * as z from 'zod'

// 用户名和密码的基础验证规则
const usernameRule = z
  .string({
    required_error: '用户名不能为空',
    invalid_type_error: '用户名必须是字符串',
  })
  .regex(/^[a-zA-Z0-9_\-.]+$/, '用户名必须是英文、数字、下划线、中划线、点')
  .min(4, '用户名长度至少4个字符')
  .max(20, '用户名长度最多20个字符')

const passwordRule = z
  .string({
    required_error: '密码不能为空',
    invalid_type_error: '密码必须是字符串',
  })
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/,
    '密码必须包含大小写字母、数字、特殊字符,长度8~30',
  )
  .min(8, '密码长度至少8个字符')
  .max(30, '密码长度最多30个字符')

// 登录表单验证模式
export const loginSchema = z.object({
  username: usernameRule,
  password: passwordRule,
})

// 注册表单验证模式
export const registerSchema = z
  .object({
    username: usernameRule,
    password: passwordRule,
    confirmPassword: z.string({
      required_error: '请确认密码',
      invalid_type_error: '确认密码必须是字符串',
    }),
    email: z
      .string({
        required_error: '邮箱不能为空',
        invalid_type_error: '邮箱必须是字符串',
      })
      .email('请输入有效的邮箱地址'),
    phone: z
      .string({
        required_error: '手机号不能为空',
        invalid_type_error: '手机号必须是字符串',
      })
      .regex(/^1[3-9]\d{9}$/, '请输入有效的手机号'),
    name: z
      .string({
        required_error: '姓名不能为空',
        invalid_type_error: '姓名必须是字符串',
      })
      .min(2, '姓名长度至少2个字符')
      .max(20, '姓名长度最多20个字符'),
    avatar: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: '两次输入的密码不一致',
    path: ['confirmPassword'],
  })

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
