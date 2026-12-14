"use client";

import React, { useState } from "react";
import { Upload, Check, ArrowRight } from "lucide-react";

const POSITIONS = [
  { title: "Production supervisor", location: "Aba, Abia", type: "Full-time", dept: "Operations" },
  { title: "Logistics coordinator", location: "Lagos", type: "Full-time", dept: "Distribution" },
  { title: "Sales and distributor manager", location: "Remote / Nigeria", type: "Full-time", dept: "Commercial" },
  { title: "Quality control officer", location: "Aba, Abia", type: "Full-time", dept: "Operations" },
  { title: "Digital marketing associate", location: "Lagos", type: "Full-time", dept: "Marketing" },
  { title: "Operations intern", location: "Aba, Abia", type: "Internship", dept: "Operations" },
];

const VALUES = [
  {
    title: "People first",
    desc: "We invest in practical training, fair pay, and clear progression from the pond floor to management.",
  },
  {
    title: "Bias for action",
    desc: "Fresh food moves on real schedules. We keep teams small, accountable, and focused on shipping clean work.",
  },
  {
    title: "One chain, one team",
    desc: "From aquaculture technicians to interstate dispatch coordinators, everyone owns the pack the customer opens.",
  },
];

export default function Careers() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      {/* Full-bleed Hero (y = 0 behind transparent header) */}
      <section className="relative w-full min-h-[70dvh] flex items-end overflow-hidden bg-[#071413]">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/process/Smiling%20man%20with%20Fendol%20Fish%20packaging.png"
            alt="Fendol Fish team member holding sealed packaging"
            className="w-full h-full object-cover object-top"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,20,19,0.5) 0%, rgba(7,20,19,0.3) 40%, rgba(7,20,19,0.88) 100%)",
            }}
          />
        </div>
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pt-36 pb-16">
          <div className="max-w-3xl">
            <h1 className="type-hero text-white mb-6">
              Build cleaner food supply across Nigeria.
            </h1>
            <p className="type-body text-white/85 max-w-xl mb-8">
              We are hiring operations leads, quality inspectors, and commercial
              builders in Aba and Lagos.
            </p>
            <a
              href="#open-roles"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200"
            >
              View open roles
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-24">
        <h2 className="type-heading text-primary mb-12">How we work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="pt-6 border-t border-outline-variant space-y-3"
            >
              <h3 className="font-display type-body font-semibold text-primary">
                {v.title}
              </h3>
              <p className="type-body text-on-surface-variant">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" className="w-full bg-surface-container py-24 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="type-heading text-primary mb-12">Open positions</h2>
          <div className="border-t border-outline-variant">
            {POSITIONS.map((p) => (
              <div
                key={p.title}
                className="py-6 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display type-body font-semibold text-primary">
                    {p.title}
                  </h3>
                  <p className="type-sm text-on-surface-variant mt-1">
                    {p.dept} · {p.location} · {p.type}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(p.title);
                    document
                      .getElementById("apply-cv")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="self-start sm:self-center px-6 py-2.5 rounded-full bg-primary text-on-primary type-sm font-semibold hover:bg-secondary hover:text-on-secondary transition-colors duration-200 cursor-pointer"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section
        id="apply-cv"
        className="max-w-3xl mx-auto px-6 md:px-12 py-24 scroll-mt-24"
      >
        <div className="mb-10 space-y-3">
          <h2 className="type-heading text-primary">Send your application</h2>
          <p className="type-body text-on-surface-variant">
            Even if your exact role is not listed above, share your CV and tell
            us how you can strengthen our team.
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
              Our hiring team will review your CV and follow up if there is a
              strong match.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div>
              <label
                htmlFor="cv-name"
                className="block type-sm font-medium text-primary mb-2"
              >
                Full name <span className="text-secondary">*</span>
              </label>
              <input
                id="cv-name"
                type="text"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="cv-email"
                className="block type-sm font-medium text-primary mb-2"
              >
                Email address <span className="text-secondary">*</span>
              </label>
              <input
                id="cv-email"
                type="email"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="cv-phone"
                className="block type-sm font-medium text-primary mb-2"
              >
                Phone number <span className="text-secondary">*</span>
              </label>
              <input
                id="cv-phone"
                type="tel"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="cv-role"
                className="block type-sm font-medium text-primary mb-2"
              >
                Role of interest
              </label>
              <select
                id="cv-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200"
              >
                <option value="">General application</option>
                {POSITIONS.map((p) => (
                  <option key={p.title} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label
                htmlFor="cv-note"
                className="block type-sm font-medium text-primary mb-2"
              >
                Short note
              </label>
              <textarea
                id="cv-note"
                rows={4}
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200 resize-none"
              />
            </div>
            <div className="md:col-span-2">
              <span className="block type-sm font-medium text-primary mb-2">
                CV or resume
              </span>
              <label className="flex items-center justify-center gap-3 p-6 border border-dashed border-outline rounded-xl hover:border-secondary transition-colors duration-200 cursor-pointer bg-surface">
                <Upload size={18} className="text-secondary" />
                <span className="type-sm font-medium text-on-surface-variant">
                  Upload PDF or DOCX
                </span>
                <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
              </label>
            </div>
            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200 cursor-pointer"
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
