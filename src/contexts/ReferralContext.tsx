"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { validateReferralCode } from "@/src/api/referral";
import { useToast } from "@/src/contexts/ToastContext";
import { extractReferralCode } from "@/src/lib/urls";

const STORAGE_KEY = "fendol_referral_attribution";
const COOKIE_NAME = "fendol_ref";
const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

interface StoredAttribution {
  referralCode: string;
  agentName?: string;
  valid: boolean;
  savedAt: number;
}

interface ReferralContextValue {
  referralCode: string;
  agentName: string | null;
  isValid: boolean;
  isValidating: boolean;
  validationMessage: string | null;
  applyReferralCode: (code: string, options?: { silent?: boolean }) => Promise<boolean>;
  clearReferralCode: () => void;
}

const ReferralContext = createContext<ReferralContextValue | null>(null);

function readStoredAttribution(): StoredAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredAttribution;
    if (!parsed?.referralCode) return null;
    if (Date.now() - (parsed.savedAt || 0) > ATTRIBUTION_TTL_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveStoredAttribution(attr: StoredAttribution | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!attr) {
      window.localStorage.removeItem(STORAGE_KEY);
      document.cookie = `${COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(attr));
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(attr.referralCode)}; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax`;
  } catch {
    /* noop */
  }
}

export function ReferralProvider({ children }: { children: React.ReactNode }) {
  const { notify } = useToast();
  const [referralCode, setReferralCode] = useState("");
  const [agentName, setAgentName] = useState<string | null>(null);
  const [isValid, setIsValid] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const initializedRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestSeqRef = useRef(0);

  const applyReferralCode = useCallback(
    async (rawCode: string, options?: { silent?: boolean }): Promise<boolean> => {
      const code = extractReferralCode(rawCode);
      abortControllerRef.current?.abort();
      const seq = ++requestSeqRef.current;

      if (!code) {
        setReferralCode("");
        setAgentName(null);
        setIsValid(false);
        setIsValidating(false);
        setValidationMessage(null);
        saveStoredAttribution(null);
        return false;
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      setIsValidating(true);
      setValidationMessage(null);

      try {
        const res = await validateReferralCode(code, controller.signal);
        if (seq !== requestSeqRef.current) return false;

        if (res.valid) {
          const canonicalCode = (res.referralCode || code).trim().toUpperCase();
          const name = res.agentName || null;
          setReferralCode(canonicalCode);
          setAgentName(name);
          setIsValid(true);
          setValidationMessage(
            name ? `Referred by ${name} (${canonicalCode})` : `Referral code ${canonicalCode} applied`
          );
          saveStoredAttribution({
            referralCode: canonicalCode,
            agentName: name || undefined,
            valid: true,
            savedAt: Date.now(),
          });
          if (!options?.silent) {
            notify(
              name
                ? `Referral code applied — Referred by ${name}`
                : `Referral code ${canonicalCode} applied`,
              "success"
            );
          }
          return true;
        } else {
          setReferralCode(code);
          setAgentName(null);
          setIsValid(false);
          setValidationMessage(
            "Referral code was not recognized. You can still complete your order normally."
          );
          if (!options?.silent) {
            notify("Referral code not recognized — your order will still go through.", "info");
          }
          return false;
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return false;
        }
        return false;
      } finally {
        if (seq === requestSeqRef.current) {
          setIsValidating(false);
        }
      }
    },
    [notify]
  );

  const clearReferralCode = useCallback(() => {
    abortControllerRef.current?.abort();
    requestSeqRef.current += 1;
    setReferralCode("");
    setAgentName(null);
    setIsValid(false);
    setIsValidating(false);
    setValidationMessage(null);
    saveStoredAttribution(null);
  }, []);

  useEffect(() => {
    if (initializedRef.current || typeof window === "undefined") return;
    initializedRef.current = true;

    const params = new URLSearchParams(window.location.search);
    const urlRef = (params.get("ref") || params.get("referralCode") || "").trim();

    if (urlRef) {
      void applyReferralCode(urlRef);
      return;
    }

    const stored = readStoredAttribution();
    if (stored?.referralCode) {
      setReferralCode(stored.referralCode);
      setAgentName(stored.agentName || null);
      setIsValid(stored.valid);
      if (stored.valid) {
        setValidationMessage(
          stored.agentName
            ? `Referred by ${stored.agentName} (${stored.referralCode})`
            : `Referral code ${stored.referralCode} applied`
        );
      }
    }
  }, [applyReferralCode]);

  const value = useMemo<ReferralContextValue>(
    () => ({
      referralCode,
      agentName,
      isValid,
      isValidating,
      validationMessage,
      applyReferralCode,
      clearReferralCode,
    }),
    [
      referralCode,
      agentName,
      isValid,
      isValidating,
      validationMessage,
      applyReferralCode,
      clearReferralCode,
    ]
  );

  return (
    <ReferralContext.Provider value={value}>{children}</ReferralContext.Provider>
  );
}

export function useReferral() {
  const ctx = useContext(ReferralContext);
  if (!ctx) {
    throw new Error("useReferral must be used within ReferralProvider");
  }
  return ctx;
}
