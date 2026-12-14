"use client";

import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

const REFERRAL_PORTAL_URL = (
  process.env.NEXT_PUBLIC_REFERRAL_PORTAL_URL || "https://referral.fendolfish.com"
).replace(/\/+$/, "");

const STEPS = [
  {
    title: "Create your agent account",
    desc: "Register free in under two minutes, verify your email, and receive your personal referral code and shareable link.",
  },
  {
    title: "Share with your network",
    desc: "Send your referral link to family, home cooks, and food vendors on WhatsApp — or give your code for in-store purchases.",
  },
  {
    title: "Earn on every order",
    desc: "Receive tiered commissions automatically on every qualifying online and walk-in purchase made with your link or code.",
  },
  {
    title: "Get paid to your bank",
    desc: "Track pending and confirmed commissions live in your agent dashboard and receive direct bank payouts.",
  },
];

const TIERS = [
  { name: "1st Purchase", referrals: "New referred customer", reward: "Highest introductory commission rate" },
  { name: "Repeat Orders", referrals: "2nd, 3rd & 4th purchases", reward: "Ongoing tiered commission on every reorder" },
  { name: "Subsequent Orders", referrals: "Lifetime customer attribution", reward: "Continuous passive commission on future orders" },
];

export default function Referral() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20 pt-28 md:pt-36">
      <section className="max-w-3xl pb-14 border-b border-outline-variant space-y-6">
        <h1 className="type-heading text-primary">
          Earn cash rewards when you introduce friends to Fendol Fish
        </h1>
        <p className="type-body text-on-surface-variant max-w-[58ch]">
          Become an official Fendol Referral Agent. Share your personal referral
          link or in-store code with home cooks, caterers, and family members,
          and earn on every qualifying order with zero inventory or startup cost.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-4">
          <a
            href={`${REFERRAL_PORTAL_URL}/register`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200"
          >
            Become an Agent
            <ArrowRight size={18} />
          </a>
          <a
            href={`${REFERRAL_PORTAL_URL}/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-outline-variant text-primary type-body font-semibold hover:border-primary transition-colors duration-200"
          >
            Agent Portal Sign In
            <ExternalLink size={16} />
          </a>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <h2 className="type-heading text-primary mb-12">How it works</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {STEPS.map((s, idx) => (
            <li
              key={s.title}
              className="pt-6 border-t border-outline-variant space-y-3"
            >
              <p className="type-sm font-semibold text-secondary tabular-nums">
                Step {idx + 1}
              </p>
              <h3 className="font-display type-body font-semibold text-primary">
                {s.title}
              </h3>
              <p className="type-body text-on-surface-variant">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="py-16 border-t border-outline-variant">
        <h2 className="type-heading text-primary mb-10">Commission structure</h2>
        <div className="border-t border-outline-variant">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className="py-6 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-display type-body font-semibold text-primary">
                  {t.name}
                </h3>
                <p className="type-sm text-on-surface-variant tabular-nums">
                  {t.referrals}
                </p>
              </div>
              <span className="type-body font-semibold text-secondary tabular-nums">
                {t.reward}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
