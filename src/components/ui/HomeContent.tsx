"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import usePublicProducts from "@/src/hooks/usePublicProducts";

const PROCESS_STAGES = [
  {
    id: "pond",
    label: "Live ponds",
    title: "Raised in clean, monitored water",
    body: "Every batch starts in our own controlled freshwater ponds in Aba. We manage feed quality and water turnover daily so the fish grows firm, clean, and free of muddy off-flavors.",
    image: "/assets/process/Live%20pond.JPG",
    alt: "Fendol Fish live freshwater catfish pond",
  },
  {
    id: "cleaning",
    label: "Preparation",
    title: "Degutted, salted, and rinsed same day",
    body: "Harvested fish move straight to our stainless preparation tables. Each catfish is thoroughly cleaned, brine-washed, and cut or coiled for even airflow before touching the racks.",
    image: "/assets/process/butcher%20preparing%20fresh%20catfish%20segments.png",
    alt: "Hygienic preparation of fresh catfish segments",
  },
  {
    id: "smoking",
    label: "Kiln smoking",
    title: "Slow-dried over controlled hardwood heat",
    body: "Modern smoking kilns draw moisture out evenly while locking in deep, clean woodsmoke aroma. No soot crust, no half-dried centers, and zero synthetic preservatives.",
    image: "/assets/process/Smoked%20fishes%20in%20the%20oven%201.png",
    alt: "Smoked catfish arranged on racks inside the drying kiln",
  },
  {
    id: "packaging",
    label: "Sealing",
    title: "Sorted by weight and sealed airtight",
    body: "Once cooled, every ring is inspected by hand, graded into small, medium, large, or extra-large packs, and sealed in food-grade packaging to protect freshness in transit.",
    image: "/assets/process/Parcel%20handoff%20with%20Fendol%20Fish%20box%203.png",
    alt: "Sealed Fendol Fish shipping carton ready for handoff",
  },
  {
    id: "dispatch",
    label: "Delivery",
    title: "Dispatched nationwide to kitchens and stores",
    body: "From single family packs to multi-carton restaurant and distributor shipments, orders leave our Aba hub daily with tracked interstate logistics.",
    image: "/assets/process/Smiling%20man%20with%20Fendol%20Fish%20packaging.png",
    alt: "Customer receiving packaged Fendol Fish box",
  },
];

const DELIVERY_SCHEDULE = [
  { region: "South East (Aba, Enugu, Owerri, Awka)", window: "24 hours" },
  { region: "Lagos metropolitan area", window: "24 to 48 hours" },
  { region: "Port Harcourt and South South", window: "48 hours" },
  { region: "Abuja FCT", window: "2 to 3 days" },
  { region: "North West and North Central", window: "3 to 4 days" },
  { region: "All other Nigerian states", window: "2 to 5 days" },
];

const TESTIMONIALS = [
  {
    quote:
      "The stockfish and catfish arrive clean, dry, and fragrant every single time. My ofe onugbu tastes like home without hours of scrubbing market dust.",
    author: "Ada O.",
    context: "Home kitchen, Enugu",
  },
  {
    quote:
      "Consistent smoke depth and exact pack counts matter when you run a busy kitchen. Fendol delivers on schedule and my diners notice the quality.",
    author: "Mama Kunle",
    context: "Restaurant owner, Lagos",
  },
  {
    quote:
      "Our Abuja cartons arrive properly sealed with zero breakage. Fair wholesale margins and steady year-round inventory keep our customers reordering.",
    author: "Blessing A.",
    context: "Regional distributor, Abuja",
  },
];

const PARTNER_TERMS = [
  {
    title: "Wholesale tier pricing",
    detail: "Direct farm-gate margins that scale cleanly as your monthly carton volume grows.",
  },
  {
    title: "Year-round kiln capacity",
    detail: "Reliable weekly supply from our Aba facility so your shelves never run dry.",
  },
  {
    title: "Protected territory options",
    detail: "Dedicated regional distribution agreements for committed state partners.",
  },
  {
    title: "Ready-to-use sales kits",
    detail: "Branded photography, pack spec sheets, and direct dispatch support for your team.",
  },
];

function formatTitleCase(name: string) {
  return name
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function Home() {
  const { products, loading, error } = usePublicProducts();
  const [activeStageId, setActiveStageId] = useState(PROCESS_STAGES[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredProducts = products.slice(0, 3);
  const activeStage =
    PROCESS_STAGES.find((stage) => stage.id === activeStageId) ||
    PROCESS_STAGES[0];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <main>
      {/* 1. FULL-BLEED PHOTOGRAPHIC HERO (y = 0 behind borderless header) */}
      <section className="relative w-full min-h-[100dvh] flex items-end overflow-hidden bg-[#071413]">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/landingimages/Smoked%20fishes%20in%20the%20oven%202.png"
            alt="Smoked catfish arranged on racks inside the Fendol Fish kiln"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,20,19,0.58) 0%, rgba(7,20,19,0.28) 40%, rgba(7,20,19,0.88) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pt-36 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <h1 className="type-hero text-white mb-6">
              Clean smoked fish, straight from our ponds.
            </h1>
            <p className="type-body text-white/85 max-w-xl mb-9">
              We raise, kiln-smoke, and vacuum-seal catfish and stockfish in Aba
              for homes, restaurants, and bulk buyers across Nigeria.
            </p>
            <Link
              href="/market"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200"
            >
              Shop the market
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED HARVEST (Asymmetric Editorial Grid) */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-outline-variant">
          <h2 className="type-heading text-primary max-w-xl">
            Freshly smoked packs ready for dispatch
          </h2>
          <Link
            href="/market"
            className="inline-flex items-center gap-2 type-body font-semibold text-primary hover:text-secondary transition-colors duration-200 shrink-0"
          >
            Browse full inventory
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading && (
          <p className="type-body text-on-surface-variant py-16">
            Loading current harvest packs...
          </p>
        )}
        {!loading && error && (
          <p className="type-body text-on-surface-variant py-16">{error}</p>
        )}

        {!loading && !error && featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 pt-12">
            {featuredProducts.map((product, idx) => {
              const isLead = idx === 0;
              return (
                <article
                  key={product.id}
                  className={
                    isLead
                      ? "md:col-span-6 group"
                      : "md:col-span-3 group"
                  }
                >
                  <Link href={`/product/${product.id}`} className="block">
                    <div
                      className={`w-full overflow-hidden rounded-xl bg-surface-container mb-5 ${
                        isLead ? "aspect-[4/3]" : "aspect-[3/4]"
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={formatTitleCase(product.name)}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out-expo"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-outline-variant/70">
                      <h3 className="font-display type-body font-semibold text-primary group-hover:text-secondary transition-colors duration-200">
                        {formatTitleCase(product.name)}
                      </h3>
                      <span className="type-body font-semibold text-primary tabular-nums shrink-0">
                        ₦{product.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="type-sm text-on-surface-variant mt-3 line-clamp-2 max-w-[52ch]">
                      {product.description}
                    </p>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. INTERACTIVE PROCESS STAGE (Pond to Parcel) */}
      <section className="w-full bg-surface-container py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <h2 className="type-heading text-primary mb-4">
                How every batch moves from pond to parcel
              </h2>
              <p className="type-body text-on-surface-variant max-w-[60ch]">
                Because we farm, clean, kiln-smoke, and pack under one roof in
                Aba, you never have to guess where your fish came from or how it
                was handled.
              </p>
            </div>

            {/* Connected Segmented Control (non-button cluster) */}
            <div
              role="tablist"
              aria-label="Processing stages"
              className="inline-flex flex-wrap bg-surface p-1.5 rounded-2xl xl:rounded-full border border-outline-variant/80 self-start shrink-0 gap-1"
            >
              {PROCESS_STAGES.map((stage) => {
                const isSelected = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`px-3.5 py-2 rounded-xl xl:rounded-full type-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-primary text-on-primary"
                        : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-surface-container-high">
                <img
                  src={activeStage.image}
                  alt={activeStage.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <h3 className="type-heading text-primary">
                  {activeStage.title}
                </h3>
                <p className="type-body text-on-surface-variant max-w-[56ch]">
                  {activeStage.body}
                </p>
                <div className="pt-2">
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-2 type-body font-semibold text-secondary hover:opacity-80 transition-opacity duration-200"
                  >
                    Explore the smokehouse gallery
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. EDITORIAL ORIGIN SPREAD (Deep Marine Ink Block) */}
      <section className="w-full bg-[#0B2220] text-[#EEF3F2]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-[3/4] max-h-[600px] w-full rounded-2xl overflow-hidden bg-[#143633]">
            <img
              src="/assets/Smoked%20fish%20presentation%20in%20smoky%20setting%201%20(1).png"
              alt="Freshly smoked Fendol Fish catfish presented in a smoky setting"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="type-heading text-white">
              Producers first, suppliers second
            </h2>
            <p className="type-body text-white/80 max-w-[58ch]">
              Most Nigerian households and food businesses still rely on open
              market stalls where smoke quality, moisture levels, and hygiene
              change from week to week.
            </p>
            <p className="type-body text-white/80 max-w-[58ch]">
              Fendol Fish removes the guesswork. We grow our own catfish, import
              air-dried cod stockfish directly from Norway and Iceland, and ship
              standardized packs straight to your kitchen door.
            </p>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-[#0B2220] type-body font-semibold hover:bg-white/90 transition-colors duration-200"
              >
                Read our story
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NATIONWIDE DISPATCH SCHEDULE */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="type-heading text-primary">
              Tracked delivery across every Nigerian state
            </h2>
            <p className="type-body text-on-surface-variant max-w-[54ch]">
              Whether you are ordering a single family pack or twenty cartons
              for a restaurant, every parcel is vacuum-sealed and dispatched
              through our Aba logistics hub.
            </p>
            <div className="pt-2">
              <Link
                href="/track"
                className="inline-flex items-center gap-2 type-body font-semibold text-primary hover:text-secondary transition-colors duration-200"
              >
                Track an existing order
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-outline-variant">
              {DELIVERY_SCHEDULE.map((row) => (
                <div
                  key={row.region}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5 border-b border-outline-variant"
                >
                  <span className="type-body font-medium text-primary">
                    {row.region}
                  </span>
                  <span className="type-body font-semibold text-secondary tabular-nums shrink-0">
                    {row.window}
                  </span>
                </div>
              ))}
            </div>
            <p className="type-sm text-on-surface-variant mt-5">
              Same-day dispatch applies to orders confirmed before 12:00 PM
              Monday through Saturday.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER VOICES */}
      <section className="w-full bg-surface-container py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="type-heading text-primary mb-14 max-w-xl">
            Trusted by home cooks, chefs, and state distributors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between pt-6 border-t border-outline-variant"
              >
                <blockquote className="type-body text-primary mb-8">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <p className="type-body font-semibold text-primary">
                    {item.author}
                  </p>
                  <p className="type-sm text-on-surface-variant">
                    {item.context}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DISTRIBUTOR PARTNERSHIP BAND */}
      <section className="w-full bg-[#143633] text-[#EEF3F2]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="type-heading text-white">
              Supply your city with Fendol Fish
            </h2>
            <p className="type-body text-white/80 max-w-[52ch]">
              Partner with us as a market agent, bulk reseller, restaurant
              supplier, or exclusive state distributor.
            </p>
            <div className="pt-3">
              <Link
                href="/distributors"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200"
              >
                Become a distributor
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 border-t border-white/15">
            {PARTNER_TERMS.map((term) => (
              <div
                key={term.title}
                className="py-6 border-b border-white/15 grid grid-cols-1 sm:grid-cols-12 gap-3"
              >
                <h3 className="sm:col-span-5 font-display type-body font-semibold text-white">
                  {term.title}
                </h3>
                <p className="sm:col-span-7 type-body text-white/75">
                  {term.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DISPATCH LOG / NEWSLETTER */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="type-heading text-primary mb-4">
            Seasonal recipes and fresh batch alerts
          </h2>
          <p className="type-body text-on-surface-variant mb-10">
            Receive Nigerian soup recipes and early notice when large stockfish
            shipments arrive.
          </p>
          {subscribed ? (
            <p className="type-body font-semibold text-secondary">
              You are on the list. Watch your inbox for our next harvest note.
            </p>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-full bg-surface border border-outline-variant text-primary placeholder:text-on-surface-variant/60 type-body outline-none focus:border-secondary transition-colors duration-200"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-primary text-on-primary type-body font-semibold hover:bg-secondary hover:text-on-secondary transition-colors duration-200 shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
