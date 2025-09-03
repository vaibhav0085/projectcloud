// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const body = await req.json();
  const { email, password } = body;

  // Login with Supabase Auth
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error || !data.user) {
    return NextResponse.json({ error: error?.message || 'Invalid credentials' }, { status: 401 });
  }

  return NextResponse.json({ user: data.user });
}
