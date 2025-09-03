import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // Supabase bypassed: always successful workshop creation
  return NextResponse.json({ message: 'Workshop submitted successfully! (mock)', workshopId: 'mock-workshop' }, { status: 201 });
}