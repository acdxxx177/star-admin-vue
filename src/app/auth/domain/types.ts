export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterCredentials {
  username: string
  password: string
  email: string
  phone: string
  name: string
  avatar?: string
}

export interface RegisterResponse {
  success: boolean
  code: number
  message: string
  data: {
    id: string
    email: string
    phone: string
  }
}

export interface LoginResponse {
  token: string
  refreshToken: string
  user: {
    id: string
    email: string
    name: string
    avatar: string
    phpne: string
    roles: string[]
    permissions: permissions[]
    department: string
  }
}

export interface permissions {
  id: string
  description: string
  resource: string
  action: string
}

export interface RefreshTokenResponse {
  token: string
  refreshToken: string
}

export interface AuthState {
  user: LoginResponse['user'] | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
}
