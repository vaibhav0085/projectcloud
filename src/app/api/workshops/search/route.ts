// route.ts
import { NextResponse } from 'next/server';

const mockWorkshops = [
  { workshop_id: 'w1', title: 'Mock Workshop 1', description: 'A mock workshop', cover: 'mock-workshop.jpg' },
  { workshop_id: 'w2', title: 'Mock Workshop 2', description: 'Another mock workshop', cover: 'mock-workshop2.jpg' }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get('keyword') || '';
  const filteredWorkshops = mockWorkshops.filter(workshop =>
    workshop.title.toLowerCase().includes(keyword.toLowerCase()) ||
    workshop.description.toLowerCase().includes(keyword.toLowerCase())
  );
  return NextResponse.json({ filteredWorkshops });
}
