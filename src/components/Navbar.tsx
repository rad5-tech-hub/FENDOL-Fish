"use client";

import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  User,
  Search,
  Menu,
  Sun,
  Moon,
  X,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { useTheme } from "./ThemeContext";
import { useAuth } from "../contexts/AuthContext";
import { buildAuthUrl } from "../lib/urls";
import { useCart } from "../contexts/CartContext";
import { useToast } from "../contexts/ToastContext";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

const NAV_LINKS = [
  { name: "Market", path: "/market" },
  { name: "Our story", path: "/about" },
  { name: "Recipes", path: "/recipes" },
  { name: "Distributors", path: "/distributors" },
  { name: "Become an Agent", path: "/referral" },
  { name: "Track order", path: "/track" },
  { name: "Contact", path: "/contact" },
];

const QUICK_SEARCH_TERMS = ["Stockfish", "Smoked catfish", "Bonga fish", "Crayfish"];

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const { notify } = useToast();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const navigate = useRouter();
  const pathname = usePathname();

  const isHeroOverlayPage =
    pathname === "/" || pathname === "/distributors" || pathname === "/careers";
  const isTransparentOverDark = isHeroOverlayPage && !isScrolled;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isSearchOpen || isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSearchOpen, isMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate.push(`/market?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleLogout = async () => {
    await logout();
    notify("Signed out", "info");
    setIsMenuOpen(false);
    navigate.push("/");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-200 ease-out-expo ${
          isTransparentOverDark
            ? "bg-transparent py-5 border-b border-transparent"
            : "bg-surface/95 backdrop-blur-md py-3.5 border-b border-outline-variant/70"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 group focus:outline-none"
          >
            <img
              src={
                isTransparentOverDark || darkMode
                  ? "/assets/logo-dark.png"
                  : "/assets/logo.png"
              }
              alt="Fendol Fish"
              className={`h-10 md:h-11 w-auto object-contain block transition-opacity duration-200 group-hover:opacity-90 ${
                isTransparentOverDark || darkMode
                  ? "rounded-md"
                  : "mix-blend-multiply"
              }`}
            />
          </Link>

          {/* Single-line Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`type-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    isTransparentOverDark
                      ? isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : isActive
                        ? "text-secondary font-semibold"
                        : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className={`p-2 rounded-full transition-colors duration-200 ${
                isTransparentOverDark
                  ? "text-white/85 hover:text-white hover:bg-white/10"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
              }`}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle color theme"
              className={`hidden sm:inline-flex p-2 rounded-full transition-colors duration-200 ${
                isTransparentOverDark
                  ? "text-white/85 hover:text-white hover:bg-white/10"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              href={mounted && isAuthenticated ? "/checkout" : buildAuthUrl("/login", { redirect: "/checkout" })}
              aria-label="Shopping cart"
              className={`relative p-2 rounded-full transition-colors duration-200 ${
                isTransparentOverDark
                  ? "text-white/85 hover:text-white hover:bg-white/10"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
              }`}
            >
              <ShoppingBag size={18} />
              {mounted && itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-secondary text-on-secondary text-[11px] font-semibold tabular-nums rounded-full flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Link>

            {mounted && isAuthenticated ? (
              <Link
                href="/dashboard"
                className={`hidden md:inline-flex items-center gap-2 px-4 py-2 type-sm font-semibold rounded-full transition-colors duration-200 ${
                  isTransparentOverDark
                    ? "bg-white text-[#0B2220] hover:bg-white/90"
                    : "bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary"
                }`}
              >
                Account
              </Link>
            ) : (
              <Link
                href={pathname === "/market" ? "/login" : "/market"}
                className={`hidden md:inline-flex items-center px-5 py-2 type-sm font-semibold rounded-full transition-colors duration-200 ${
                  isTransparentOverDark
                    ? "bg-white text-[#0B2220] hover:bg-white/90"
                    : "bg-secondary text-on-secondary hover:opacity-90"
                }`}
              >
                {pathname === "/market" ? "Sign in" : "Shop fish"}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-2 rounded-full transition-colors duration-200 ${
                isTransparentOverDark
                  ? "text-white hover:bg-white/10"
                  : "text-primary hover:bg-surface-container"
              }`}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-md flex items-center justify-center p-6"
          >
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="absolute top-6 right-6 p-3 rounded-full text-primary hover:bg-surface-container transition-colors duration-200"
            >
              <X size={24} />
            </button>

            <div className="w-full max-w-2xl">
              <form onSubmit={handleSearch} className="relative mb-10">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search smoked catfish, stockfish, bonga..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-secondary py-5 type-heading text-primary placeholder:text-on-surface-variant/40 outline-none pr-14 transition-colors duration-200"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-secondary transition-colors duration-200"
                >
                  <Search size={24} />
                </button>
              </form>

              <div>
                <p className="type-sm font-medium text-on-surface-variant mb-4">
                  Popular searches
                </p>
                <div className="flex flex-wrap gap-6">
                  {QUICK_SEARCH_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        navigate.push(`/market?search=${encodeURIComponent(term)}`);
                        setIsSearchOpen(false);
                      }}
                      className="type-body font-semibold text-primary hover:text-secondary transition-colors duration-200 underline underline-offset-4 decoration-outline-variant hover:decoration-secondary"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-[100] bg-background flex flex-col h-[100dvh]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/60">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center"
              >
                <img
                  src={darkMode ? "/assets/logo-dark.png" : "/assets/logo.png"}
                  alt="Fendol Fish"
                  className={`h-10 w-auto object-contain block ${
                    darkMode ? "rounded-md" : "mix-blend-multiply"
                  }`}
                />
              </Link>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full text-primary hover:bg-surface-container transition-colors duration-200"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-1">
              {[
                { name: "Home", path: "/" },
                ...NAV_LINKS,
                { name: "Gallery", path: "/gallery" },
                { name: "Careers", path: "/careers" },
                { name: "Refer and earn", path: "/referral" },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3.5 border-b border-outline-variant/40 font-display text-xl font-semibold transition-colors duration-200 ${
                    pathname === link.path
                      ? "text-secondary"
                      : "text-primary hover:text-secondary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="px-6 py-6 bg-surface-container border-t border-outline-variant/60 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="inline-flex items-center gap-2.5 type-sm font-medium text-primary"
                >
                  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  <span>{darkMode ? "Light theme" : "Dark theme"}</span>
                </button>

                {mounted && isAuthenticated ? (
                  <div className="flex items-center gap-5">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsMenuOpen(false)}
                      className="inline-flex items-center gap-2 type-sm font-semibold text-primary"
                    >
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1.5 type-sm font-medium text-on-surface-variant"
                    >
                      <LogOut size={16} /> Sign out
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center gap-2 type-sm font-semibold text-primary"
                  >
                    <User size={16} /> Sign in
                  </Link>
                )}
              </div>

              <Link
                href="/market"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-3.5 bg-secondary text-on-secondary text-center type-body font-semibold rounded-full"
              >
                Shop the market
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top offset spacer only on non-hero pages */}
      {!isHeroOverlayPage && <div className="h-[72px]" aria-hidden="true" />}
    </>
  );
}
