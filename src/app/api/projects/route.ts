import { NextResponse } from 'next/server';

const mockProjects = [
  { id: 1, project_id: 'p1', title: 'Mock Project 1', description: 'A mock project', cover: 'mock-cover.jpg', verified: true, created_at: '', aishe: '', owner: '', author: '' },
  { id: 2, project_id: 'p2', title: 'Mock Project 2', description: 'Another mock project', cover: 'mock-cover2.jpg', verified: true, created_at: '', aishe: '', owner: '', author: '' }
];

export async function GET(request: Request) {
  // Supabase bypassed: return mock data
  return NextResponse.json({ data: mockProjects });
}