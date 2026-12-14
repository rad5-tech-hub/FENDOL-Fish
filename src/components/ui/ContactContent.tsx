"use client";

import React, { useState } from "react";
import { MessageSquare, Check } from "lucide-react";

const FAQS = [
  {
    q: "Do you deliver outside Aba and Lagos?",
    a: "Yes. We ship nationwide across Nigeria using tracked transit partners, with delivery taking 24 hours to 5 business days depending on your state.",
  },
  {
    q: "Is there a minimum order for home kitchens?",
    a: "No minimum applies to retail packs. You can order a single pack for a family pot of soup or multiple cartons for events.",
  },
  {
    q: "When does wholesale pricing apply?",
    a: "Wholesale pricing begins at 10 kg for single-line orders or 25 kg for mixed cartons. Use the intake form above for our current wholesale sheet.",
  },
  {
    q: "How should I store smoked catfish at home?",
    a: "Keep opened packs in an airtight container in a cool, dry cupboard. For storage beyond 60 days, seal tightly and freeze.",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      <section className="max-w-3xl pb-12 border-b border-outline-variant">
        <h1 className="type-heading text-primary mb-4">
          Talk directly with our Aba dispatch desk
        </h1>
        <p className="type-body text-on-surface-variant max-w-[58ch]">
          Reach out for retail orders, restaurant supply schedules, or bulk
          carton quotes across Nigeria.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-14 py-16 items-start">
        {/* Left: Direct channels */}
        <div className="lg:col-span-5 space-y-10">
          <dl className="border-t border-outline-variant divide-y divide-outline-variant">
            <div className="py-5">
              <dt className="type-sm font-medium text-on-surface-variant mb-1">
                Processing hub
              </dt>
              <dd className="type-body font-semibold text-primary">
                Kilometer 5 Osisioma Industrial Layout, Aba, Abia State
              </dd>
            </div>
            <div className="py-5">
              <dt className="type-sm font-medium text-on-surface-variant mb-1">
                Phone lines
              </dt>
              <dd className="type-body font-semibold text-primary tabular-nums">
                0805 264 1000, 0817 000 2853
              </dd>
            </div>
            <div className="py-5">
              <dt className="type-sm font-medium text-on-surface-variant mb-1">
                Email
              </dt>
              <dd className="type-body font-semibold text-primary">
                <a
                  href="mailto:admin@fendolgroup.com"
                  className="hover:text-secondary transition-colors duration-200"
                >
                  admin@fendolgroup.com
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="type-sm font-medium text-on-surface-variant mb-1">
                Dispatch hours
              </dt>
              <dd className="type-body font-semibold text-primary tabular-nums">
                Monday to Friday, 8:00 AM to 6:00 PM. Saturday, 9:00 AM to 4:00 PM.
              </dd>
            </div>
          </dl>

          <div className="p-8 rounded-2xl bg-[#0B2220] text-[#EEF3F2] space-y-4">
            <h2 className="font-display type-body font-semibold text-white">
              Priority WhatsApp dispatch
            </h2>
            <p className="type-sm text-white/80">
              Best for same-day batch confirmation, live order tracking, and
              rapid restocks for restaurants.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/2348052641000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#0B2220] type-sm font-semibold hover:bg-white/90 transition-colors duration-200"
              >
                <MessageSquare size={16} /> Message on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right: Wholesale Intake Form */}
        <div className="lg:col-span-7">
          <h2 className="type-heading text-primary mb-3">
            Wholesale and restaurant intake
          </h2>
          <p className="type-body text-on-surface-variant mb-8">
            Share your monthly volume needs and we will send current carton
            pricing.
          </p>

          {submitted ? (
            <div className="p-10 rounded-2xl bg-surface-container border border-outline-variant space-y-3">
              <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                <Check size={20} />
              </div>
              <h3 className="font-display type-body font-semibold text-primary">
                Inquiry sent
              </h3>
              <p className="type-body text-on-surface-variant">
                Our sales desk has received your request and typically responds
                within two business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block type-sm font-medium text-primary mb-2"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter full name"
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-business"
                    className="block type-sm font-medium text-primary mb-2"
                  >
                    Business or kitchen name
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    placeholder="Optional for personal orders"
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block type-sm font-medium text-primary mb-2"
                  >
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="+234 800 000 0000"
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-location"
                    className="block type-sm font-medium text-primary mb-2"
                  >
                    Delivery city and state
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    required
                    placeholder="e.g. Lekki, Lagos"
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
                  />
                </div>
              </div>

              <div>
                <span className="block type-sm font-medium text-primary mb-3">
                  Products of interest
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Smoked catfish packs",
                    "Mixed catfish combos",
                    "Whole stockfish",
                    "Dried crayfish and bonga",
                  ].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 cursor-pointer py-2 type-body text-primary"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-secondary rounded cursor-pointer"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block type-sm font-medium text-primary mb-2"
                >
                  Order notes or monthly volume
                </label>
                <textarea
                  id="contact-notes"
                  rows={4}
                  placeholder="Tell us the pack sizes or monthly carton quantity you need..."
                  className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200 cursor-pointer"
              >
                Send wholesale request
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Logistics FAQ */}
      <section className="py-16 border-t border-outline-variant">
        <h2 className="type-heading text-primary mb-12">
          Common delivery questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="pt-6 border-t border-outline-variant space-y-2.5"
            >
              <h3 className="font-display type-body font-semibold text-primary">
                {item.q}
              </h3>
              <p className="type-body text-on-surface-variant">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
