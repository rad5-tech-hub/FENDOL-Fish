"use client";

import React, { useState } from "react";
import { Search, Package, Truck, CheckCircle, Clock, MessageCircle } from "lucide-react";

type Step = { key: string; label: string; date?: string; icon: React.ComponentType<{ size?: number }> };

const MOCK_TIMELINE: Step[] = [
  { key: "placed", label: "Order placed", date: "Mar 15, 2026 · 09:42 AM", icon: CheckCircle },
  { key: "processed", label: "Smoked and sealed in Aba", date: "Mar 15, 2026 · 02:18 PM", icon: Package },
  { key: "shipped", label: "In interstate transit", date: "Mar 16, 2026 · 07:05 AM", icon: Truck },
  { key: "delivery", label: "Out for delivery", date: "Estimated Mar 17, 2026", icon: Clock },
  { key: "delivered", label: "Delivered", icon: CheckCircle },
];

export default function OrderTracking() {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);
  const activeStep = 2;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) setSearched(true);
  };

  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      <section className="max-w-2xl pb-10">
        <h1 className="type-heading text-primary mb-4">Track your order</h1>
        <p className="type-body text-on-surface-variant max-w-[56ch]">
          Enter the order ID from your confirmation email or WhatsApp receipt to
          check your shipment status.
        </p>
      </section>

      <form onSubmit={handleTrack} className="max-w-2xl mb-16">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. FND-2026-00432"
              className="w-full pl-12 pr-5 py-4 rounded-full bg-surface border border-outline-variant text-primary type-body tabular-nums outline-none focus:border-secondary transition-colors duration-200"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200 cursor-pointer shrink-0"
          >
            Check status
          </button>
        </div>
      </form>

      {searched ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-outline-variant">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="type-sm text-on-surface-variant">Order reference</p>
              <h2 className="type-heading text-primary tabular-nums mt-1">
                {orderId.toUpperCase()}
              </h2>
            </div>

            <dl className="border-t border-outline-variant divide-y divide-outline-variant">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">Status</dt>
                <dd className="type-sm font-semibold text-secondary">
                  In transit
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">
                  Estimated arrival
                </dt>
                <dd className="type-sm font-semibold text-primary tabular-nums">
                  Mar 17, 2026
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">Destination</dt>
                <dd className="type-sm font-semibold text-primary">Lagos, NG</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">Carrier</dt>
                <dd className="type-sm font-semibold text-primary">
                  Fendol Dispatch
                </dd>
              </div>
            </dl>

            <a
              href="https://wa.me/2348052641000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#15803D] text-white type-sm font-semibold hover:opacity-90 transition-opacity duration-200"
            >
              <MessageCircle size={16} /> Contact dispatch support
            </a>
          </div>

          <div className="lg:col-span-8 lg:pl-8 lg:border-l lg:border-outline-variant">
            <h3 className="font-display type-body font-semibold text-primary mb-8">
              Shipment timeline
            </h3>
            <ol className="space-y-8">
              {MOCK_TIMELINE.map((step, idx) => {
                const done = idx <= activeStep;
                const current = idx === activeStep;
                const Icon = step.icon;
                return (
                  <li key={step.key} className="flex items-start gap-5">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        current
                          ? "bg-secondary text-on-secondary"
                          : done
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="pt-1">
                      <p
                        className={`type-body font-semibold ${
                          done ? "text-primary" : "text-on-surface-variant"
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.date && (
                        <p className="type-sm text-on-surface-variant tabular-nums mt-0.5">
                          {step.date}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10 border-t border-outline-variant">
          {[
            {
              title: "Find your order ID",
              desc: "Your reference code starts with FND and appears in your checkout email or SMS.",
            },
            {
              title: "Follow live transit",
              desc: "See when your pack leaves our Aba hub and arrives at your city park or doorstep.",
            },
            {
              title: "Reach our desk",
              desc: "Need to adjust a delivery address? Message our dispatch line on WhatsApp.",
            },
          ].map((item) => (
            <div key={item.title} className="space-y-2">
              <h2 className="font-display type-body font-semibold text-primary">
                {item.title}
              </h2>
              <p className="type-body text-on-surface-variant">{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
