import { type NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/lib/session'

const publicPaths = new Set(['/login'])

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const isPublic = publicPaths.has(pathname)

  const token = req.cookies.get('admin_session')?.value
  const session = await decrypt(token)
  const authenticated = session !== null

  if (!isPublic && !authenticated) {
    const url = new URL('/login', req.url)
    url.searchParams.set('from', pathname)
    return NextResponse.redirect(url)
  }

  if (isPublic && authenticated) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon\\.ico).*)'],
}
