import { NextResponse } from 'next/server';

const mockProjects = [
  { id: 1, project_id: 'p1', title: 'Mock Project 1', description: 'A mock project', cover: 'mock-cover.jpg', verified: true },
  { id: 2, project_id: 'p2', title: 'Mock Project 2', description: 'Another mock project', cover: 'mock-cover2.jpg', verified: true }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get('keyword') || '';
  const filtered = mockProjects.filter(project =>
    project.title.toLowerCase().includes(keyword.toLowerCase()) ||
    project.description.toLowerCase().includes(keyword.toLowerCase())
  );
  return NextResponse.json({ data: filtered });
}
