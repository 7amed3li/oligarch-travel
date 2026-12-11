import { NextResponse } from 'next/server';
import { invalidContactField } from '@/lib/contact';

// Email copy of every booking request (Ergin, 2026-12-11): the same
// text the guest sends on WhatsApp also lands in the agency inbox.
// The Resend key lives only in server environment variables.
export const runtime = 'nodejs';

function esc(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  const name = String(body?.name ?? '').trim().slice(0, 200);
  const surname = String(body?.surname ?? '').trim().slice(0, 200);
  const email = String(body?.email ?? '').trim().slice(0, 200);
  const phone = String(body?.phone ?? '').trim().slice(0, 60);
  const text = String(body?.text ?? '').trim().slice(0, 12000);

  if (!text || invalidContactField({ name, surname, email, phone })) {
    return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 500 });
  }
  const to = process.env.CONTACT_TO_EMAIL || 'info@oligarchtour.com';

  const payload = {
    from: 'BYZIST Website <onboarding@resend.dev>',
    to: [to],
    reply_to: email,
    subject: `New booking request: ${name} ${surname} (BYZIST)`,
    text,
    html: `<p>${esc(text).replace(/\n/g, '<br/>')}</p>`,
  };

  let res: Response;
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('Resend booking copy failed', res.status, detail.slice(0, 500));
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  const data = await res.json().catch(() => ({}));
  return NextResponse.json({ ok: true, id: data?.id ?? null });
}
