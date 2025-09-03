// app/api/projects/add/route.ts

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  // Supabase bypassed: always successful project creation
  return NextResponse.json({ message: 'Project created (mock)' });
}