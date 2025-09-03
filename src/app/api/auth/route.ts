// src/app/api/auth/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  // Supabase bypassed: always unauthenticated
  return NextResponse.json({ authenticated: false });
}
