"use client";

import React, { useState } from "react";

const CATEGORIES = ["All", "Our fish", "Packaging and delivery"];

const GALLERY_IMAGES = [
  {
    id: 1,
    category: "Our fish",
    url: "/assets/process/Live%20pond.JPG",
    title: "Live catfish pond in Aba",
  },
  {
    id: 2,
    category: "Our fish",
    url: "/assets/process/butcher%20preparing%20fresh%20catfish%20segments.png",
    title: "Clean same-day preparation",
  },
  {
    id: 3,
    category: "Our fish",
    url: "/assets/process/Smoked%20fishes%20in%20the%20oven%201.png",
    title: "Kiln rack arrangement",
  },
  {
    id: 4,
    category: "Our fish",
    url: "/assets/landingimages/Smoked%20fishes%20in%20the%20oven%202.png",
    title: "Batch hardwood drying",
  },
  {
    id: 5,
    category: "Our fish",
    url: "/assets/Smoked%20fish%20in%20aesthetic%20detailing%201.png",
    title: "Finished golden skin texture",
  },
  {
    id: 6,
    category: "Our fish",
    url: "/assets/Smoked%20fish%20presentation%20in%20smoky%20setting%201%20(1).png",
    title: "Fresh off the smoking rack",
  },
  {
    id: 7,
    category: "Packaging and delivery",
    url: "/assets/process/Smiling%20man%20with%20Fendol%20Fish%20packaging.png",
    title: "Sealed Fendol Fish carton",
  },
  {
    id: 8,
    category: "Packaging and delivery",
    url: "/assets/process/Parcel%20handoff%20with%20Fendol%20Fish%20box%203.png",
    title: "Nationwide parcel handoff",
  },
  {
    id: 9,
    category: "Our fish",
    url: "/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting.png",
    title: "Smoked catfish rings",
  },
  {
    id: 10,
    category: "Our fish",
    url: "/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting%201.png",
    title: "Deep woodfire aroma",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      <section className="pb-10 border-b border-outline-variant flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="type-heading text-primary mb-4">
            Inside our Aba ponds and smokehouse
          </h1>
          <p className="type-body text-on-surface-variant max-w-[58ch]">
            Unfiltered views of how we raise, prepare, smoke, and package every
            order before it leaves our hub.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="inline-flex bg-surface-container p-1 rounded-full border border-outline-variant/80 self-start"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full type-sm font-medium transition-colors duration-200 ${
                  isSelected
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {filteredImages.map((img) => (
          <figure key={img.id} className="group">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container mb-3.5">
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out-expo"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-4">
              <span className="type-body font-medium text-primary">
                {img.title}
              </span>
              <span className="type-sm text-on-surface-variant shrink-0">
                {img.category}
              </span>
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
