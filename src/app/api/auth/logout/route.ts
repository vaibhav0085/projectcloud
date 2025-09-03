import { NextResponse } from 'next/server';

export async function POST() {
  // Supabase bypassed: always successful logout
  return NextResponse.json({ message: 'Successfully signed out' });
}
