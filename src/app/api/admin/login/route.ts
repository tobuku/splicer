import { NextRequest } from 'next/server'
import { signAdminToken, safePasswordMatch } from '@/lib/admin-auth'

export async function POST(req: NextRequest) {
  let body: { password?: string }
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }

  const secret = process.env.ADMIN_SECRET
  if (!secret || secret.length < 16) {
    return Response.json({ error: 'Admin not configured' }, { status: 503 })
  }

  if (!body.password || !safePasswordMatch(body.password, secret)) {
    return Response.json({ error: 'Incorrect password' }, { status: 401 })
  }

  const token = signAdminToken()
  if (!token) {
    return Response.json({ error: 'Token signing failed' }, { status: 500 })
  }

  return Response.json({ token })
}
