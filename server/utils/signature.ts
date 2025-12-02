import crypto from 'crypto'

/**
 * 验证请求签名
 * @param timestamp 请求时间戳
 * @param nonce 随机数
 * @param body 请求体
 * @param secretKey 密钥
 * @param signature 待验证的签名
 * @returns 是否验证通过
 */
export function verifySignature(
  timestamp: string,
  nonce: string,
  body: any,
  secretKey: string,
  signature: string
): boolean {
  // 拼接字符串：timestamp + nonce + secretKey + body
  const bodyStr = typeof body === 'string' ? body : JSON.stringify(body)
  const str = timestamp + nonce + secretKey + bodyStr

  // 创建 SHA-1 加密实例
  const sha1 = crypto.createHash('sha1')
  sha1.update(str, 'utf-8')

  // 计算加密结果（16进制字符串）
  const encryptedStr = sha1.digest('hex')

  // 比较加密结果
  return encryptedStr === signature
}

/**
 * 生成请求签名（用于测试）
 * @param timestamp 请求时间戳
 * @param nonce 随机数
 * @param body 请求体
 * @param secretKey 密钥
 * @returns 签名
 */
export function generateSignature(
  timestamp: string,
  nonce: string,
  body: any,
  secretKey: string
): string {
  const bodyStr = typeof body === 'string' ? body : JSON.stringify(body)
  const str = timestamp + nonce + secretKey + bodyStr

  const sha1 = crypto.createHash('sha1')
  sha1.update(str, 'utf-8')

  return sha1.digest('hex')
}

