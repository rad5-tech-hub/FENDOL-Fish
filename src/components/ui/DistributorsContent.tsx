"use client";

import React, { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

const MODELS = [
  {
    name: "Bulk reseller",
    desc: "Buy sealed cartons at wholesale rates and resell at healthy retail margins in your city.",
  },
  {
    name: "State distributor",
    desc: "Hold exclusive territory supply rights and manage downstream resellers across your state.",
  },
  {
    name: "Market agent",
    desc: "Operate directly from a local market hub with steady weekly restocks and clear settlements.",
  },
  {
    name: "Restaurant supplier",
    desc: "Focus on commercial kitchens, hotels, and catering teams that reorder every week.",
  },
];

const STEPS = [
  {
    title: "Submit your details",
    desc: "Share your location, preferred partnership path, and estimated monthly carton volume.",
  },
  {
    title: "Partner review",
    desc: "Our Aba commercial desk reviews your territory and responds within 48 hours.",
  },
  {
    title: "Onboarding and kit",
    desc: "Confirm your supply agreement and receive wholesale price sheets and sales assets.",
  },
  {
    title: "First dispatch",
    desc: "Place your opening carton order and begin supplying customers in your area.",
  },
];

const PROJECTIONS = [
  { tier: "Market agent", volume: "50 cartons monthly", range: "₦150,000 to ₦250,000" },
  { tier: "Bulk reseller", volume: "200 cartons monthly", range: "₦600,000 to ₦900,000" },
  { tier: "State distributor", volume: "1,000+ cartons monthly", range: "₦2.5M to ₦4M+" },
];

export default function Distributors() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    businessType: "Bulk reseller",
    capacity: "",
    region: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      {/* Full-bleed Hero (y = 0 behind transparent navbar) */}
      <section className="relative w-full min-h-[75dvh] flex items-end overflow-hidden bg-[#071413]">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/process/Parcel%20handoff%20with%20Fendol%20Fish%20box%203.png"
            alt="Fendol Fish shipping box handoff for wholesale partners"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,20,19,0.5) 0%, rgba(7,20,19,0.28) 40%, rgba(7,20,19,0.88) 100%)",
            }}
          />
        </div>
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pt-36 pb-16 md:pb-20">
          <div className="max-w-3xl">
            <h1 className="type-hero text-white mb-6">
              Distribute clean fish across your state.
            </h1>
            <p className="type-body text-white/85 max-w-xl mb-8">
              Build a recurring supply business backed by our Aba farm, steady
              kiln capacity, and nationwide interstate dispatch.
            </p>
            <a
              href="#apply"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200"
            >
              Apply for distribution
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Partnership Paths */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-24">
        <h2 className="type-heading text-primary mb-12">Partnership models</h2>
        <div className="border-t border-outline-variant">
          {MODELS.map((model) => (
            <div
              key={model.name}
              className="py-7 border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <h3 className="md:col-span-4 font-display type-body font-semibold text-primary">
                {model.name}
              </h3>
              <p className="md:col-span-8 type-body text-on-surface-variant max-w-[60ch]">
                {model.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Genuine 4-step onboarding sequence */}
      <section className="w-full bg-surface-container py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="type-heading text-primary mb-12">
            How onboarding works
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {STEPS.map((step, idx) => (
              <li
                key={step.title}
                className="pt-6 border-t border-outline-variant space-y-3"
              >
                <p className="type-sm font-semibold text-secondary tabular-nums">
                  Step {idx + 1}
                </p>
                <h3 className="font-display type-body font-semibold text-primary">
                  {step.title}
                </h3>
                <p className="type-body text-on-surface-variant">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Earnings Projections */}
      <section className="w-full bg-[#0B2220] text-[#EEF3F2] py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="type-heading text-white">
              Transparent wholesale margins
            </h2>
            <p className="type-body text-white/80 max-w-[52ch]">
              Estimated monthly gross margins based on active Fendol Fish
              partners operating across Nigerian urban markets.
            </p>
          </div>
          <div className="lg:col-span-7 border-t border-white/15">
            {PROJECTIONS.map((row) => (
              <div
                key={row.tier}
                className="py-6 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <h3 className="font-display type-body font-semibold text-white">
                    {row.tier}
                  </h3>
                  <p className="type-sm text-white/70 tabular-nums">
                    {row.volume}
                  </p>
                </div>
                <span className="type-body font-semibold text-[#F4A084] tabular-nums">
                  {row.range}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section
        id="apply"
        className="max-w-3xl mx-auto px-6 md:px-12 py-24 scroll-mt-24"
      >
        <div className="mb-10 space-y-3">
          <h2 className="type-heading text-primary">
            Apply to become a distributor
          </h2>
          <p className="type-body text-on-surface-variant">
            Tell us about your market and expected carton volume. Our commercial
            desk responds within 48 hours.
          </p>
        </div>

        {submitted ? (
          <div className="p-10 rounded-2xl bg-surface-container border border-outline-variant space-y-3">
            <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
              <Check size={20} />
            </div>
            <h3 className="font-display type-body font-semibold text-primary">
              Application received
            </h3>
            <p className="type-body text-on-surface-variant">
              Thank you, {form.name || "partner"}. Our Aba commercial team will
              reach out within 48 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <FormField
              label="Full name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <FormField
              label="Phone number"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <FormField
              label="Email address"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
            <FormField
              label="City and state"
              name="location"
              value={form.location}
              onChange={handleChange}
              required
            />
            <div>
              <label
                htmlFor="businessType"
                className="block type-sm font-medium text-primary mb-2"
              >
                Partnership model
              </label>
              <select
                id="businessType"
                name="businessType"
                value={form.businessType}
                onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
              >
                {MODELS.map((m) => (
                  <option key={m.name} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <FormField
              label="Monthly capacity (cartons)"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
            />
            <div className="md:col-span-2">
              <FormField
                label="Preferred distribution region"
                name="region"
                value={form.region}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200 cursor-pointer"
              >
                Submit application
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block type-sm font-medium text-primary mb-2"
      >
        {label}
        {required && <span className="text-secondary"> *</span>}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
      />
    </div>
  );
}
