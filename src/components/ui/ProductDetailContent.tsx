"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ShoppingBag, Check, Truck } from "lucide-react";
import usePublicProducts from "@/src/hooks/usePublicProducts";
import { useCart } from "@/src/contexts/CartContext";
import { useToast } from "@/src/contexts/ToastContext";
import { useAuth } from "@/src/contexts/AuthContext";
import { buildAuthUrl } from "@/src/lib/urls";
import packData from "@/src/data/packs.json";

function formatTitleCase(name: string) {
  return name.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useRouter();
  const { products, loading, error } = usePublicProducts();
  const { addToCart } = useCart();
  const { notify } = useToast();
  const { isAuthenticated } = useAuth();
  const product = products.find((p) => p.id === id);

  const packDetails = packData.packs.find((p) => p.name === product?.name);
  const comboDetails = packData.combos.find((c) => c.name === product?.name);

  const sizeOptions = packDetails
    ? packDetails.items.filter((item) => item.quantity > 0)
    : [];

  const comboOptions = comboDetails ? comboDetails.packs : [];

  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (sizeOptions.length > 0 && !selectedVariant) {
      setSelectedVariant(sizeOptions[0].size);
    } else if (comboOptions.length > 0 && !selectedVariant) {
      setSelectedVariant(comboOptions[0].name);
    }
  }, [sizeOptions, comboOptions, selectedVariant]);

  useEffect(() => {
    if (!product) return;
    let basePrice = product.price;

    if (packDetails) {
      basePrice = packDetails.price;
    } else if (comboDetails) {
      const selectedComboPack = comboDetails.packs.find(
        (p) => p.name === selectedVariant
      );
      if (selectedComboPack) {
        basePrice = selectedComboPack.price;
      }
    }

    setCurrentPrice(basePrice * quantity);
  }, [product, packDetails, comboDetails, selectedVariant, quantity]);

  useEffect(() => {
    if (!loading && !error && !product) {
      navigate.push("/market");
    }
  }, [product, loading, error, navigate]);

  const getFinalProductForCart = () => {
    if (!product) return null;
    let finalPrice = product.price;
    if (packDetails) finalPrice = packDetails.price;
    if (comboDetails) {
      const selectedComboPack = comboDetails.packs.find(
        (p) => p.name === selectedVariant
      );
      if (selectedComboPack) finalPrice = selectedComboPack.price;
    }
    return { ...product, price: finalPrice };
  };

  const handleAddToCart = () => {
    const cartProduct = getFinalProductForCart();
    if (!cartProduct) return;

    addToCart(cartProduct, selectedVariant, quantity);
    setAddedToCart(true);
    notify(
      `${quantity} x ${formatTitleCase(cartProduct.name)} (${selectedVariant}) added to cart`,
      "success"
    );
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handlePurchase = () => {
    const cartProduct = getFinalProductForCart();
    if (!cartProduct) return;

    addToCart(cartProduct, selectedVariant, quantity);
    if (!isAuthenticated) {
      notify("Please sign in to proceed to checkout.", "info");
      navigate.push(buildAuthUrl("/login", { redirect: "/checkout" }));
      return;
    }
    navigate.push("/checkout");
  };

  const handleQuantityChange = (delta: number) => {
    if (quantity + delta < 1) return;
    setQuantity((prev) => prev + delta);
  };

  if (loading) {
    return (
      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-24">
        <p className="type-body text-on-surface-variant">Loading product...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-24">
        <p className="type-body text-on-surface-variant">{error}</p>
      </main>
    );
  }

  if (!product) return null;

  const selectedComboDetail = comboOptions.find(
    (p) => p.name === selectedVariant
  );

  return (
    <main>
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-10 md:py-16">
        <Link
          href="/market"
          className="inline-flex items-center gap-2 type-sm font-medium text-on-surface-variant hover:text-primary transition-colors duration-200 mb-10"
        >
          <ArrowLeft size={16} /> Back to market
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Product Image */}
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden bg-surface-container lg:sticky lg:top-24">
            <img
              className="w-full h-full object-cover"
              src={product.image}
              alt={formatTitleCase(product.name)}
            />
          </div>

          {/* Right: Configuration & Purchase */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4 pb-6 border-b border-outline-variant">
              <h1 className="type-heading text-primary">
                {formatTitleCase(product.name)}
              </h1>
              <p className="type-body text-on-surface-variant max-w-[54ch]">
                {product.details || product.description}
              </p>
              <p className="type-heading text-primary tabular-nums pt-2">
                ₦{currentPrice.toLocaleString()}
              </p>
            </div>

            {/* Variant + Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {packDetails && (
                <div>
                  <label
                    htmlFor="variant-select"
                    className="block type-sm font-medium text-primary mb-2"
                  >
                    Fish size
                  </label>
                  <select
                    id="variant-select"
                    value={selectedVariant}
                    onChange={(e) => setSelectedVariant(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200 cursor-pointer"
                  >
                    {sizeOptions.map((item) => (
                      <option key={item.size} value={item.size}>
                        {item.size} ({item.quantity}{" "}
                        {item.quantity === 1 ? "piece" : "pieces"})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {comboDetails && (
                <div>
                  <label
                    htmlFor="combo-select"
                    className="block type-sm font-medium text-primary mb-2"
                  >
                    Pack size
                  </label>
                  <select
                    id="combo-select"
                    value={selectedVariant}
                    onChange={(e) => setSelectedVariant(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-outline-variant text-primary type-body outline-none focus:border-secondary transition-colors duration-200 cursor-pointer"
                  >
                    {comboOptions.map((pack) => (
                      <option key={pack.name} value={pack.name}>
                        {pack.name} (₦{pack.price.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <span className="block type-sm font-medium text-primary mb-2">
                  Quantity
                </span>
                <div className="flex items-center rounded-xl border border-outline-variant bg-surface overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    aria-label="Decrease quantity"
                    className="w-12 h-[50px] flex items-center justify-center text-primary hover:bg-surface-container transition-colors duration-200 type-body font-semibold"
                  >
                    -
                  </button>
                  <div className="flex-1 h-[50px] flex items-center justify-center border-x border-outline-variant type-body font-semibold text-primary tabular-nums">
                    {quantity}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    aria-label="Increase quantity"
                    className="w-12 h-[50px] flex items-center justify-center text-primary hover:bg-surface-container transition-colors duration-200 type-body font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {selectedComboDetail && (
              <div className="p-5 rounded-xl bg-surface-container">
                <p className="type-sm font-semibold text-primary mb-2">
                  Included in {selectedComboDetail.name}
                </p>
                <ul className="space-y-1.5 type-body text-on-surface-variant">
                  {selectedComboDetail.items
                    .filter((item) => item.quantity > 0)
                    .map((item, idx) => (
                      <li key={idx} className="tabular-nums">
                        {item.quantity} x {item.size}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            {/* Actions: Add to Cart + Buy Now (two genuinely distinct checkout actions) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                type="button"
                onClick={handlePurchase}
                className="w-full py-4 px-6 rounded-full bg-secondary text-on-secondary type-body font-semibold hover:opacity-92 transition-opacity duration-200 cursor-pointer"
              >
                Buy now
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full py-4 px-6 rounded-full type-body font-semibold transition-colors duration-200 cursor-pointer inline-flex items-center justify-center gap-2 border ${
                  addedToCart
                    ? "bg-[#15803D] text-white border-[#15803D]"
                    : "bg-surface text-primary border-outline-variant hover:border-primary"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={18} /> Added to cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} /> Add to cart
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-outline-variant type-sm text-on-surface-variant">
              <Truck size={18} className="text-secondary shrink-0" />
              <span>
                Vacuum-sealed in Aba and dispatched nationwide in 24 hours to 5
                days.
              </span>
            </div>

            {/* Key details hairlines */}
            <dl className="border-t border-outline-variant divide-y divide-outline-variant">
              <div className="py-4 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">Origin</dt>
                <dd className="type-sm font-semibold text-primary text-right">
                  {product.origin || "Fendol Farms, Aba, Abia State"}
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">Shelf life</dt>
                <dd className="type-sm font-semibold text-primary tabular-nums text-right">
                  {product.shelfLife || "6 to 12 months when stored dry"}
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="type-sm text-on-surface-variant">
                  Flavor profile
                </dt>
                <dd className="type-sm font-semibold text-primary text-right">
                  Deep hardwood smoke, firm flesh, zero grit
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Processing Standard */}
      <section className="w-full bg-surface-container py-20 md:py-28 mt-12">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="type-heading text-primary">
              Hygienic kiln smoking built for clean soups
            </h2>
            <p className="type-body text-on-surface-variant max-w-[54ch]">
              Every fish is degutted, rinsed in clean brine, and slow-smoked on
              elevated racks inside enclosed kilns. Natural oils seal into the
              flesh without ash residue or preservatives.
            </p>
          </div>
          <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-surface-container-high">
            <img
              src="/assets/process/Smoked%20fishes%20in%20the%20oven%201.png"
              alt="Catfish arranged neatly on kiln racks during smoking"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
