'use server'

import { redirect } from 'next/navigation'
import { createSession } from '@/lib/session'
import { mockAdminUsers } from '@/lib/mock-data'
import type { FormState, AdminSessionPayload } from '@antigravity/types'

export async function loginAction(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = formData.get('email')
  const password = formData.get('password')

  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return { success: false, message: 'Email and password are required' }
  }

  const admin = mockAdminUsers.find(
    (u) => u.email === email.toLowerCase().trim() && u.deletedAt === null,
  )

  if (!admin || admin.password !== password) {
    return { success: false, message: 'Invalid email or password' }
  }

  await createSession({
    sub: admin.id,
    email: admin.email,
    firstName: admin.firstName,
    lastName: admin.lastName,
    role: admin.role as AdminSessionPayload['role'],
  })

  redirect('/dashboard')
}
