import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, budget } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    // In a real app, send email or write to CRM here.
    console.log('New inquiry', { name, email, budget, message });

    return NextResponse.json({ ok: true, message: 'Thanks! We will be in touch shortly.' });
  } catch (error) {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
}
