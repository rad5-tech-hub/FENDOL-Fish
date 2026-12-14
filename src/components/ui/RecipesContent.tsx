"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const RECIPES = [
  {
    id: "ofe-onugbu",
    title: "Ofe Onugbu (Bitterleaf soup)",
    summary:
      "The classic Igbo soup built on slow-simmered stockfish, smoked catfish, and cocoyam paste.",
    fish: "Whole stockfish and smoked catfish",
    serves: "6 servings",
    time: "1 hr 30 mins",
    ingredients: [
      "2 medium stockfish pieces, soaked overnight",
      "1 large smoked catfish, rinsed and broken into chunks",
      "500g assorted meat (beef, shaki, kpomo)",
      "3 cups washed bitterleaf with a gentle trace of bitterness left",
      "2 cups cocoyam paste (ede ofe) for thickening",
      "300ml red palm oil",
      "2 tbsp ground crayfish, seasoning cubes, salt, and pepper",
    ],
    method: [
      "Boil and season your assorted meat until tender, keeping all of the stock.",
      "Soak stockfish overnight or in hot water for 2 to 3 hours, then rinse clean.",
      "Heat palm oil gently in your pot without bleaching so it keeps its color and aroma.",
      "Add meat stock, stockfish, smoked catfish, and ground crayfish. Simmer for 15 minutes.",
      "Drop cocoyam paste in small lumps into the simmering pot and stir gently until thickened.",
      "Fold in the washed bitterleaf and cook for 10 minutes so the greens stay vibrant.",
      "Taste, adjust seasoning, and serve hot with pounded yam, eba, or fufu.",
    ],
    tip: "Avoid over-washing the bitterleaf. A subtle bitter edge balances the richness of smoked catfish and stockfish gelatin.",
    image: "/assets/landingimages/Smoked%20fish%20presentation%20in%20smoky%20setting.png",
  },
  {
    id: "egusi-soup",
    title: "Egusi soup (Yoruba style)",
    summary:
      "Thick, deeply savory melon-seed soup layered with smoked catfish and coastal bonga fish.",
    fish: "Smoked catfish and dried bonga fish",
    serves: "6 servings",
    time: "1 hr",
    ingredients: [
      "3 cups ground egusi (melon seeds)",
      "1 large smoked catfish, broken into hearty pieces",
      "3 to 4 wraps dried bonga fish (shawa)",
      "500g assorted meat or chicken",
      "300ml red palm oil",
      "2 large tomatoes, 2 red bell peppers, and 3 scotch bonnets, blended",
      "2 handfuls spinach or ugwu leaves, ground crayfish, and seasoning",
    ],
    method: [
      "Season and cook your meat until tender and reserve the rich stock.",
      "Warm palm oil in a wide pot and fry the blended pepper base until reduced and aromatic.",
      "Mix egusi with a splash of water into a thick paste, scoop into the pepper in mounds, and fry untouched for 5 minutes before folding gently.",
      "Pour in the meat stock along with crayfish, bonga fish, and smoked catfish.",
      "Simmer on medium heat for 20 to 25 minutes, stirring occasionally so the base does not catch.",
      "Add your chopped greens 5 minutes before taking the pot off the heat.",
      "Serve alongside pounded yam, amala, or eba.",
    ],
    tip: "Pairing smoked catfish with dried bonga fish gives egusi a layered savoriness that seasoning cubes cannot replicate.",
    image: "/assets/Smoked%20fish%20in%20aesthetic%20detailing%201.png",
  },
];

export default function Recipes() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">
      <section className="max-w-3xl pb-12 border-b border-outline-variant">
        <h1 className="type-heading text-primary mb-4">
          Nigerian soup recipes built around clean smoked fish
        </h1>
        <p className="type-body text-on-surface-variant max-w-[60ch]">
          Smoked catfish and stockfish carry the real backbone of traditional
          pots. Start with these two foundational recipes.
        </p>
      </section>

      <div className="divide-y divide-outline-variant">
        {RECIPES.map((recipe, idx) => (
          <article
            key={recipe.id}
            className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div
              className={`lg:col-span-5 ${
                idx % 2 !== 0 ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container lg:sticky lg:top-24">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div
              className={`lg:col-span-7 space-y-10 ${
                idx % 2 !== 0 ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <div className="space-y-3 pb-6 border-b border-outline-variant">
                <h2 className="type-heading text-primary">{recipe.title}</h2>
                <p className="type-body text-on-surface-variant max-w-[58ch]">
                  {recipe.summary}
                </p>
                <p className="type-sm font-medium text-secondary tabular-nums pt-2">
                  {recipe.time} · {recipe.serves} · {recipe.fish}
                </p>
              </div>

              <div>
                <h3 className="font-display type-body font-semibold text-primary mb-4">
                  Ingredients
                </h3>
                <ul className="space-y-2.5 type-body text-on-surface-variant list-disc pl-5 max-w-[60ch]">
                  {recipe.ingredients.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display type-body font-semibold text-primary mb-4">
                  Preparation
                </h3>
                <ol className="space-y-4 type-body text-on-surface-variant list-decimal pl-5 max-w-[60ch]">
                  {recipe.method.map((step, i) => (
                    <li key={i} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container border-l-4 border-secondary space-y-2">
                <p className="type-sm font-semibold text-primary">
                  Kitchen note
                </p>
                <p className="type-body text-on-surface-variant">
                  {recipe.tip}
                </p>
              </div>

              <Link
                href="/market"
                className="inline-flex items-center gap-2 type-body font-semibold text-primary hover:text-secondary transition-colors duration-200"
              >
                Shop fish for this recipe
                <ArrowRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
