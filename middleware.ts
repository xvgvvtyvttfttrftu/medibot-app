import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  const isOnDashboard = nextUrl.pathname.startsWith('/dashboard') ||
    nextUrl.pathname.startsWith('/chat') ||
    nextUrl.pathname.startsWith('/hospitals') ||
    nextUrl.pathname.startsWith('/medications') ||
    nextUrl.pathname.startsWith('/profile') ||
    nextUrl.pathname.startsWith('/settings') ||
    nextUrl.pathname.startsWith('/onboarding')

  if (isOnDashboard && !isLoggedIn) {
    return NextResponse.redirect(new URL('/signin', nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/chat/:path*',
    '/hospitals/:path*',
    '/medications/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/onboarding',
  ],
}
