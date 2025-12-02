import type { H3Event } from 'h3'

/**
 * 成功响应
 */
export function successResponse<T = any>(data: T) {
  return {
    code: 0,
    msg: '',
    data
  }
}

/**
 * 错误响应
 */
export function errorResponse(
  code: number,
  message: { zh: string; en: string } | string
) {
  const msg =
    typeof message === 'string'
      ? JSON.stringify({ zh: message, en: message })
      : JSON.stringify(message)

  return {
    code,
    msg,
    data: null
  }
}

/**
 * 错误码常量
 */
export const ErrorCode = {
  CONFIG_ERROR: 1254400, // 配置错误
  PERMISSION_ERROR: 1254403, // 用户访问权限异常
  SYSTEM_ERROR: 1254500, // 系统异常
  RATE_LIMIT_ERROR: 1254501, // 限流异常
  PAYMENT_ERROR: 1254505 // 付费错误异常
}

