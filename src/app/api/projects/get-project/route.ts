import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Supabase bypassed: return mock project
  return NextResponse.json({ data: { id: 1, project_id: 'p1', title: 'Mock Project 1', description: 'A mock project', cover: 'mock-cover.jpg', verified: true } });
}
