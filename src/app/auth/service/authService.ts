import type { RefreshTokenResponse } from '@/app/auth/domain/types'
import { useAuthStore } from '../store/auth'
// src/services/authService.ts
export interface AuthService {
  token: string | null
  refreshTokenHandle: () => Promise<RefreshTokenResponse>
}

// 具体实现（适配 Pinia）
export class PiniaAuthService implements AuthService {
  private store: ReturnType<typeof useAuthStore>

  constructor() {
    this.store = useAuthStore()
  }

  get token() {
    return this.store.getters.accessToken()
  }

  get refreshToken() {
    return this.store.getters.refreshToken()
  }

  async refreshTokenHandle() {
    // 处理 token 刷新逻辑
    return await this.store.refreshToken()
  }
}
