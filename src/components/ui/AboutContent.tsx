"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PRINCIPLES = [
  {
    title: "Freshness without compromise",
    body: "If a batch does not smell clean and dry to the bone, it never leaves our Aba facility. Every carton is inspected by hand before sealing.",
  },
  {
    title: "Zero shortcuts or additives",
    body: "No synthetic preservatives, no dye, and no oil-coating to mask age. What you open in your kitchen is pure, slow-smoked fish.",
  },
  {
    title: "Built for Nigerian kitchens",
    body: "Stockfish and smoked catfish carry the depth of ofe onugbu, egusi, and banga. We prepare them cleanly so your soups start with honest flavor.",
  },
];

const METRICS = [
  { value: "5,000+", label: "Orders delivered" },
  { value: "20+", label: "Nigerian states served" },
  { value: "11", label: "Standardized pack lines" },
  { value: "4.9", label: "Average customer rating" },
];

export default function About() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      <section className="max-w-3xl pb-12 border-b border-outline-variant">
        <h1 className="type-heading text-primary mb-6">
          Clean Nigerian fish, raised and smoked under one roof
        </h1>
        <p className="type-body text-on-surface-variant max-w-[60ch]">
          Fendol Fish started with a direct conviction: households and food
          businesses should not have to dig through dusty market stalls hoping
          their smoked fish is clean and properly dried.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-16 md:py-24 items-start">
        <div className="lg:col-span-6 space-y-6">
          <p className="type-body text-on-surface-variant max-w-[60ch]">
            We began by raising, smoking, and packaging catfish in-house, then
            expanded to sourcing air-dried Norwegian and Icelandic cod stockfish
            directly from trusted exporters. Today we supply homes, restaurants,
            caterers, and regional distributors across Nigeria.
          </p>
          <blockquote className="py-8 border-y border-outline-variant font-display type-heading text-primary">
            We grow the fish, clean it, smoke it, seal it, and deliver it
            straight to your door.
          </blockquote>
          <p className="type-body text-on-surface-variant max-w-[60ch]">
            Controlling the entire chain removes middlemen and protects
            consistency. You know the exact source, weight grade, and drying
            standard of every pack you open.
          </p>
          <div className="pt-4">
            <Link
              href="/market"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200"
            >
              Shop fresh packs
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 aspect-[4/3] lg:aspect-[3/4] max-h-[600px] w-full rounded-2xl overflow-hidden bg-surface-container">
          <img
            src="/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting%201.png"
            alt="Freshly smoked Fendol Fish catfish presentation"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="py-16 border-t border-outline-variant">
        <h2 className="type-heading text-primary mb-12">What we stand for</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="pt-6 border-t border-outline-variant space-y-3"
            >
              <h3 className="font-display type-body font-semibold text-primary">
                {item.title}
              </h3>
              <p className="type-body text-on-surface-variant">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl bg-[#0B2220] text-[#EEF3F2] px-8 md:px-14 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        {METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="type-heading text-white tabular-nums mb-1">
              {metric.value}
            </p>
            <p className="type-sm text-white/75">{metric.label}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
