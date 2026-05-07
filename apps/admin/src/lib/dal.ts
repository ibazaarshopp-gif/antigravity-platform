import 'server-only'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { getSession } from './session'
import type { AdminSessionPayload } from '@antigravity/types'

export const verifySession = cache(async (): Promise<AdminSessionPayload> => {
  const session = await getSession()
  if (session === null) {
    redirect('/login')
  }
  return session
})
