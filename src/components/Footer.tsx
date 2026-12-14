"use client";

import React from "react";
import { Mail, Instagram, Facebook } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B2220] text-[#EEF3F2] border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/assets/logo-dark.png"
                alt="Fendol Fish"
                className="h-12 w-auto object-contain rounded-md block"
              />
            </Link>
            <p className="type-body text-white/75 max-w-sm">
              Clean smoked catfish, Norwegian stockfish, and coastal dried fish
              processed in-house in Aba and delivered nationwide.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors duration-200"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2.5 rounded-full border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors duration-200"
              >
                <Facebook size={18} />
              </a>
              <a
                href="mailto:admin@fendolgroup.com"
                aria-label="Email Fendol Fish"
                className="p-2.5 rounded-full border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors duration-200"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display type-body font-semibold text-white mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/market"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  The market
                </Link>
              </li>
              <li>
                <Link
                  href="/recipes"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Soup recipes
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Smokehouse gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/track"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Track an order
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display type-body font-semibold text-white mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Our story
                </Link>
              </li>
              <li>
                <Link
                  href="/distributors"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Distributors
                </Link>
              </li>
              <li>
                <Link
                  href="/referral"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Refer and earn
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="type-sm text-white/75 hover:text-white transition-colors duration-200"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display type-body font-semibold text-white mb-5">
              Aba processing hub
            </h3>
            <p className="type-sm text-white/75">
              Kilometer 5 Osisioma Industrial Layout, Aba, Abia State
            </p>
            <p className="type-sm text-white/75 tabular-nums">
              0805 264 1000, 0817 000 2853
            </p>
            <p className="type-sm text-white font-medium">
              <a
                href="mailto:admin@fendolgroup.com"
                className="hover:underline underline-offset-4"
              >
                admin@fendolgroup.com
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 type-sm text-white/60">
          <p className="tabular-nums">© 2026 Fendol Fish. All rights reserved.</p>
          <Link
            href="/contact"
            className="text-white/75 hover:text-white transition-colors duration-200"
          >
            Wholesale and dispatch inquiries
          </Link>
        </div>
      </div>
    </footer>
  );
}
