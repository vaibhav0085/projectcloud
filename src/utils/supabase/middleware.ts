import { NextResponse, type NextRequest } from 'next/server';

// Define your protected and public-only routes
const protectedRoutes = ['/profile/*']
const publicOnlyRoutes = ['/auth/*']
const adminOnlyRoutes = ['/admin/*']

export async function updateSession(request: NextRequest) {
  // Supabase bypassed: always allow
  return NextResponse.next();
}