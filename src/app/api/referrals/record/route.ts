import { NextRequest, NextResponse } from 'next/server';

const REFERRAL_API_URL = (
  process.env.REFERRAL_API_BASE_URL ||
  process.env.NEXT_PUBLIC_REFERRAL_API_URL ||
  'https://57l1rs8m-3000.eun1.devtunnels.ms'
).replace(/\/+$/, '');

const REFERRAL_SERVICE_KEY = (process.env.REFERRAL_SERVICE_KEY || '').trim();

export async function POST(request: NextRequest) {
  if (!REFERRAL_SERVICE_KEY) {
    return NextResponse.json(
      { recorded: false, reason: 'SERVICE_KEY_NOT_CONFIGURED' },
      { status: 200 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { recorded: false, reason: 'INVALID_JSON' },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(`${REFERRAL_API_URL}/api/internal/referrals`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Service-Key': REFERRAL_SERVICE_KEY,
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    const data = await res.json().catch(() => ({ recorded: false }));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { recorded: false, reason: 'REFERRAL_API_UNREACHABLE' },
      { status: 200 }
    );
  }
}
