export type ClientSessionPayload = {
  sub: string
  email: string
  firstName: string
  lastName: string
  role: 'client'
  iat?: number
  exp?: number
}

export type AdminSessionPayload = {
  sub: string
  email: string
  firstName: string
  lastName: string
  role: 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF'
  iat?: number
  exp?: number
}

export type SessionPayload = ClientSessionPayload | AdminSessionPayload

export type ClientSession = {
  id: string
  email: string
  firstName: string
  lastName: string
  loyaltyPoints: number
}

export type AdminSession = {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF'
}
