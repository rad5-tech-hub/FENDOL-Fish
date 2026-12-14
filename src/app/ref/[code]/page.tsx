"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useReferral } from "@/src/contexts/ReferralContext";

export default function ReferralLandingPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const { applyReferralCode, agentName, isValid } = useReferral();
  const [status, setStatus] = useState<"checking" | "done">("checking");
  const code = decodeURIComponent(params?.code || "").trim();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const run = async () => {
      if (code) {
        await applyReferralCode(code, { silent: false });
      }
      setStatus("done");
      timer = setTimeout(() => {
        router.replace("/market");
      }, 1400);
    };
    void run();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [code, applyReferralCode, router]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 pt-28 pb-20">
      <div className="max-w-md w-full bg-surface border border-outline-variant rounded-md p-8 text-center space-y-5 shadow-sm">
        {status === "checking" ? (
          <>
            <Loader2 className="w-10 h-10 text-secondary animate-spin mx-auto" />
            <h1 className="font-display text-2xl font-bold text-primary">
              Applying referral link…
            </h1>
            <p className="type-sm text-on-surface-variant">
              Validating code <span className="font-mono font-semibold text-primary">{code}</span>
            </p>
          </>
        ) : (
          <>
            <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto" />
            <h1 className="font-display text-2xl font-bold text-primary">
              {isValid
                ? agentName
                  ? `Welcome! Referred by ${agentName}`
                  : "Referral code applied"
                : "Welcome to Fendol Fish"}
            </h1>
            <p className="type-sm text-on-surface-variant">
              {isValid
                ? `Code ${code} will be attached automatically when you check out. Taking you to the market…`
                : "Taking you to the Fendol Fish market…"}
            </p>
            <div className="pt-2">
              <Link
                href="/market"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-on-secondary text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Shop now <ArrowRight size={16} />
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
