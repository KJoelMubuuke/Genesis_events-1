import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // For now just log the payload server-side. Replace with email or persistence later.
    // Note: Running locally, check terminal or server logs to see this output.
    // eslint-disable-next-line no-console
    console.log('Contact form submission:', data);

    return NextResponse.json({ success: true, message: 'Message received' });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
  }
}
