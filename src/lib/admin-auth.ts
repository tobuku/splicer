import { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'
import { timingSafeEqual } from 'node:crypto'

const JWT_ISSUER = 'splicelist-admin'

function getSecret(): string | null {
  const s = process.env.ADMIN_SECRET
  return s && s.length >= 16 ? s : null
}

/**
 * Sign a short-lived admin JWT (12 h).
 */
export function signAdminToken(): string | null {
  const secret = getSecret()
  if (!secret) return null
  return jwt.sign({ role: 'admin' }, secret, { expiresIn: '12h', issuer: JWT_ISSUER })
}

/**
 * Verify that the request carries a valid admin JWT in the Authorization header.
 */
export function verifyAdmin(req: NextRequest): boolean {
  const secret = getSecret()
  if (!secret) return false

  const authHeader = req.headers.get('authorization')
  if (!authHeader) return false

  const token = authHeader.replace(/^Bearer\s+/i, '')
  if (!token) return false

  try {
    jwt.verify(token, secret, { issuer: JWT_ISSUER })
    return true
  } catch {
    return false
  }
}

/**
 * Timing-safe password comparison.
 */
export function safePasswordMatch(input: string, expected: string): boolean {
  if (input.length !== expected.length) return false
  const a = Buffer.from(input, 'utf-8')
  const b = Buffer.from(expected, 'utf-8')
  return timingSafeEqual(a, b)
}

export function unauthorizedResponse() {
  return Response.json({ error: 'Unauthorized' }, { status: 401 })
}
