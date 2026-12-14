"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const PHONE = "2348052641000";
const DEFAULT_MSG = "Hello Fendol Fish, I would like to place an order.";

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(DEFAULT_MSG)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="bg-surface border border-outline-variant rounded-2xl shadow-xl p-6 w-80">
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-display type-body font-semibold text-primary">
              Order via WhatsApp
            </h4>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 hover:bg-surface-container rounded-full transition-colors duration-200"
              aria-label="Close chat panel"
            >
              <X size={16} className="text-on-surface-variant" />
            </button>
          </div>
          <p className="type-sm text-on-surface-variant mb-5">
            Ask about today&apos;s fresh batch, bulk carton pricing, or
            interstate delivery times.
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#15803D] text-white type-sm font-semibold rounded-full hover:opacity-90 transition-opacity duration-200"
          >
            <MessageCircle size={16} /> Start WhatsApp chat
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open WhatsApp dispatch chat"
        className="h-12 px-5 bg-[#0B2220] dark:bg-surface-container-high text-white rounded-full shadow-lg border border-white/15 hover:bg-secondary transition-colors duration-200 flex items-center gap-2.5 type-sm font-semibold"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
