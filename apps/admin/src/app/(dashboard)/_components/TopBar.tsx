'use client'

import { useTransition } from 'react'
import { LogOut } from 'lucide-react'
import { logout } from '@/lib/actions'
import type { AdminSessionPayload } from '@antigravity/types'

export default function TopBar({ session }: { session: AdminSessionPayload }) {
  const [pending, startTransition] = useTransition()

  function handleLogout() {
    startTransition(async () => {
      await logout()
    })
  }

  const initials = `${session.firstName.charAt(0)}${session.lastName.charAt(0)}`

  return (
    <header className="flex h-16 items-center justify-end gap-4 border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">
            {session.firstName} {session.lastName}
          </p>
          <p className="text-xs text-gray-500">{session.role.replace(/_/g, ' ')}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
          {initials}
        </div>
        <button
          onClick={handleLogout}
          disabled={pending}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 transition-colors"
          title="Sign out"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </header>
  )
}
