import 'server-only'
import { SignJWT, jwtVerify, type JWTPayload } from 'jose'
import { cookies } from 'next/headers'
import type { AdminSessionPayload } from '@antigravity/types'

const COOKIE_NAME = 'admin_session'
const SESSION_TTL_HOURS = 8

function secretKey(): Uint8Array {
  const key = process.env['JWT_SECRET']
  if (!key) throw new Error('JWT_SECRET is not configured')
  return new TextEncoder().encode(key)
}

export async function encrypt(payload: AdminSessionPayload): Promise<string> {
  return new SignJWT(payload as unknown as JWTPayload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_HOURS}h`)
    .sign(secretKey())
}

export async function decrypt(token: string | undefined): Promise<AdminSessionPayload | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ['HS256'] })
    return payload as unknown as AdminSessionPayload
  } catch {
    return null
  }
}

export async function createSession(data: AdminSessionPayload): Promise<void> {
  const token = await encrypt(data)
  const expires = new Date(Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000)
  const store = await cookies()
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env['NODE_ENV'] === 'production',
    expires,
    sameSite: 'lax',
    path: '/',
  })
}

export async function getSession(): Promise<AdminSessionPayload | null> {
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value
  return decrypt(token)
}

export async function deleteSession(): Promise<void> {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}
