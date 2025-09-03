import { NextResponse } from 'next/server';

const mockWorkshops = [
  { workshop_id: 'w1', title: 'Mock Workshop 1', description: 'A mock workshop', cover: 'mock-workshop.jpg', link: '', author: '', aishe: '', owner: 'owner1' },
  { workshop_id: 'w2', title: 'Mock Workshop 2', description: 'Another mock workshop', cover: 'mock-workshop2.jpg', link: '', author: '', aishe: '', owner: 'owner2' }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Owner ID is required' }, { status: 400 });
  }
  const data = mockWorkshops.filter(w => w.owner === id);
  return NextResponse.json({ data });
}
