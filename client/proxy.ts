// // middleware.ts (root of project, next to package.json)
// import { NextResponse } from 'next/server'
// import type { NextRequest } from 'next/server'

// export function middleware(request: NextRequest) {
//   const { pathname } = request.nextUrl
//   const isLoggedIn = request.cookies.get('token') // or however you store auth

//   // Redirect root to login
//   if (pathname === '/') {
//     return NextResponse.redirect(new URL('/login', request.url))
//   }

//   // Protect dashboard routes
//   if (pathname.startsWith('/dashboard') && !isLoggedIn) {
//     return NextResponse.redirect(new URL('/login', request.url))
//   }

//   // Redirect logged-in users away from login
//   if (pathname === '/login' && isLoggedIn) {
//     return NextResponse.redirect(new URL('/dashboard', request.url))
//   }
// }

// export const config = {
//   matcher: ['/', '/login', '/dashboard/:path*']
// }

// proxy.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/', '/login', '/dashboard/:path*']
}