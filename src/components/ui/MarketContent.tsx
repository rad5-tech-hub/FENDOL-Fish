"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { X } from "lucide-react";
import usePublicProducts from "@/src/hooks/usePublicProducts";

function formatTitleCase(name: string) {
  return name.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}

function MarketContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchBarQuery = searchParams.get("search");
  const [activeCategory, setActiveCategory] = useState("All Products");
  const { products, categories, loading, error } = usePublicProducts();

  useEffect(() => {
    if (!categories.includes(activeCategory)) {
      setActiveCategory("All Products");
    }
  }, [categories, activeCategory]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      activeCategory === "All Products" || p.category === activeCategory;
    const matchesSearch =
      !searchBarQuery ||
      p.name.toLowerCase().includes(searchBarQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchBarQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchBarQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      {/* Direct opening into live inventory */}
      <section className="pb-10 border-b border-outline-variant flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="type-heading text-primary mb-4">
            {searchBarQuery ? `Results for "${searchBarQuery}"` : "Fresh market inventory"}
          </h1>
          <p className="type-body text-on-surface-variant max-w-[60ch]">
            Kiln-smoked catfish packs and mixed-size combos sorted by weight,
            vacuum-sealed in Aba, and delivered nationwide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {searchBarQuery && (
            <button
              type="button"
              onClick={() => router.push("/market")}
              className="inline-flex items-center gap-1.5 type-sm font-medium text-secondary hover:opacity-80 transition-opacity duration-200"
            >
              <X size={15} /> Clear search
            </button>
          )}

          {/* Connected segmented category filter */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="inline-flex bg-surface-container p-1 rounded-full border border-outline-variant/80"
          >
            {categories.map((cat) => {
              const count =
                cat === "All Products"
                  ? products.length
                  : products.filter((p) => p.category === cat).length;
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full type-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  <span>{cat === "All Products" ? "All" : cat}</span>
                  <span className="tabular-nums opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="pt-12">
        {loading && (
          <p className="type-body text-on-surface-variant py-16">
            Loading inventory...
          </p>
        )}
        {!loading && error && (
          <p className="type-body text-on-surface-variant py-16">{error}</p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group flex flex-col">
                <Link href={`/product/${product.id}`} className="flex flex-col h-full">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-container mb-5">
                    <img
                      src={product.image}
                      alt={formatTitleCase(product.name)}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out-expo"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-outline-variant/70">
                    <h2 className="font-display type-body font-semibold text-primary group-hover:text-secondary transition-colors duration-200">
                      {formatTitleCase(product.name)}
                    </h2>
                    <span className="type-body font-semibold text-primary tabular-nums shrink-0">
                      ₦{product.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="type-sm text-on-surface-variant mt-3 line-clamp-2 flex-1">
                    {product.description}
                  </p>
                  <p className="type-sm font-medium text-secondary mt-4">
                    Select size and order
                  </p>
                </Link>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="py-24 text-center space-y-4">
            <p className="type-body text-on-surface-variant">
              No packs matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All Products");
                router.push("/market");
              }}
              className="type-sm font-semibold text-secondary underline underline-offset-4"
            >
              Reset inventory view
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default function Market() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-24 type-body text-on-surface-variant">
          Loading market...
        </div>
      }
    >
      <MarketContent />
    </Suspense>
  );
}
