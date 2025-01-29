import { ResponseCode } from './types'

export class HttpError extends Error {
  constructor(
    public code: ResponseCode,
    message: string,
    public data?: unknown,
    public originalError?: unknown,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}
