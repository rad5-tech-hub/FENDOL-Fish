export interface ValidateReferralResult {
  valid: boolean;
  referralCode?: string;
  agentName?: string;
}

export interface RecordOnlineReferralPayload {
  referralCode: string;
  saleReference: string;
  saleId: string;
  channel: 'online';
  orderAmount: number;
  amountPaid: number;
  transactionDate: string;
  customer: {
    key: string;
    name?: string;
    email?: string;
    phone?: string;
  };
}

export async function validateReferralCode(
  code: string,
  signal?: AbortSignal
): Promise<ValidateReferralResult> {
  const trimmed = code.trim();
  if (!trimmed) return { valid: false };
  try {
    const res = await fetch(`/api/referrals/validate/${encodeURIComponent(trimmed)}`, {
      method: 'GET',
      cache: 'no-store',
      signal,
    });
    if (!res.ok) return { valid: false };
    return (await res.json()) as ValidateReferralResult;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    return { valid: false };
  }
}

export async function recordOnlineReferral(
  payload: RecordOnlineReferralPayload
): Promise<{ recorded?: boolean; duplicate?: boolean; reason?: string }> {
  try {
    const res = await fetch('/api/referrals/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return (await res.json().catch(() => ({ recorded: false }))) as {
      recorded?: boolean;
      duplicate?: boolean;
      reason?: string;
    };
  } catch {
    return { recorded: false, reason: 'NETWORK_ERROR' };
  }
}
