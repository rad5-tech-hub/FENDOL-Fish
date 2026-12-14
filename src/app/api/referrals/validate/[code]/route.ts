import { NextRequest, NextResponse } from 'next/server';

const REFERRAL_API_URL = (
  process.env.REFERRAL_API_BASE_URL ||
  process.env.NEXT_PUBLIC_REFERRAL_API_URL ||
  'https://57l1rs8m-3000.eun1.devtunnels.ms'
).replace(/\/+$/, '');

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const trimmed = (code || '').trim();
  if (!trimmed) {
    return NextResponse.json({ valid: false });
  }

  try {
    const res = await fetch(
      `${REFERRAL_API_URL}/api/referrals/validate/${encodeURIComponent(trimmed)}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      return NextResponse.json({ valid: false });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ valid: false, error: 'Unable to reach referral service' });
  }
}
