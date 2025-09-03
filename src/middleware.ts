import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Supabase bypassed: always allow
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/profile/:path*',
    '/auth/:path*',
    '/admin:path*',
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};