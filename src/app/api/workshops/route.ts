import { NextResponse } from 'next/server';

const mockWorkshops = [
  { workshop_id: 'w1', title: 'Mock Workshop 1', description: 'A mock workshop', cover: 'mock-workshop.jpg', link: '', author: '', aishe: '' },
  { workshop_id: 'w2', title: 'Mock Workshop 2', description: 'Another mock workshop', cover: 'mock-workshop2.jpg', link: '', author: '', aishe: '' }
];

export async function GET(request: Request) {
  // Supabase bypassed: return mock data
  return NextResponse.json({ workshops: mockWorkshops });
}