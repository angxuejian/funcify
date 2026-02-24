

/**
 * 对字符串进行 SHA-256 哈希
 * @param {string} str 需要计算 hash 的字符串
 * @returns {Promise<string>} 生成的 16 进制 hash 字符串
 */
async function _hashString(str) {
  const encoder = new TextEncoder()
  const data = encoder.encode(str)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

module.exports = _hashString
