/**
 * 登录入参
 */
export interface LoginCredentials {
  username: string
  password: string
}

/**
 * 注册入参
 */
export interface RegisterCredentials {
  username: string
  password: string
  email: string
  phone: string
  name: string
  avatar?: string
}

/**
 * 注册响应
 */
export interface RegisterResponse {
  user: userState
}

/**
 * 登录响应
 */
export interface LoginResponse {
  token: string
  refreshToken: string
  user: userState
}

/**
 * 用户信息
 */
export interface userState {
  id: string
  email: string
  name: string
  avatar: string
  phpne: string
  roles: string[]
  permissions: permissions[]
  department: string
}

/**
 * 权限类型
 */
export interface permissions {
  id: string
  description: string
  resource: string
  action: string
}

/**
 * 激活账号入参
 */
export interface ActivateCredentials {
  userId: string
  code: string
}

/**
 * 激活账号响应
 */
export interface ActivateResponse {
  user: userState
}

/**
 * 刷新token响应
 */
export interface RefreshTokenResponse {
  token: string
  refreshToken: string
}

/**
 * 认证状态Store
 */
export interface AuthState {
  user: LoginResponse['user'] | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
}
