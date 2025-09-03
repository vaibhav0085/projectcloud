import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Supabase bypassed: return mock count
  return NextResponse.json({ count: 2 });
}