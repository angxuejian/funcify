const hashString = require('../lib/hashString')

describe('hashString', () => {
  global.crypto = require('crypto').webcrypto

  it('should return sha256 hash string', async () => {
    const result = await _hashString('hello')

    expect(typeof result).toBe('string')
    expect(result.length).toBe(64) // SHA-256 => 64 位 hex
  })

  it('same input should return same hash', async () => {
    const hash1 = await _hashString('hello')
    const hash2 = await _hashString('hello')

    expect(hash1).toBe(hash2)
  })

  it('different input should return different hash', async () => {
    const hash1 = await _hashString('hello')
    const hash2 = await _hashString('world')

    expect(hash1).not.toBe(hash2)
  })

  it('empty string should return valid hash', async () => {
    const result = await _hashString('')

    expect(typeof result).toBe('string')
    expect(result.length).toBe(64)
  })
})
