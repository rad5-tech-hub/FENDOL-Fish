import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/src/components/ThemeContext";
import { AuthProvider } from "@/src/contexts/AuthContext";
import { CartProvider } from "@/src/contexts/CartContext";
import { ToastProvider } from "@/src/contexts/ToastContext";
import { ReferralProvider } from "@/src/contexts/ReferralContext";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import WhatsAppButton from "@/src/components/WhatsAppButton";
import ScrollRestoration from "@/src/components/ScrollRestoration";
import "../index.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://fendolfish.com"),
  title: {
    default: "Fendol Fish | Clean Smoked Catfish & Stockfish Supply",
    template: "%s | Fendol Fish",
  },
  description:
    "Farm-raised smoked catfish, Norwegian stockfish, and dried fish processed hygienically in Aba and delivered nationwide across Nigeria.",
  keywords: [
    "fish",
    "stockfish",
    "smoked catfish",
    "dried fish",
    "nigeria",
    "fendol fish",
  ],
  openGraph: {
    title: "Fendol Fish | Clean Smoked Catfish & Stockfish Supply",
    description:
      "Farm-raised smoked catfish, Norwegian stockfish, and dried fish processed hygienically in Aba and delivered nationwide.",
    url: "/",
    siteName: "Fendol Fish",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fendol Fish | Clean Smoked Catfish & Stockfish Supply",
    description:
      "Farm-raised smoked catfish, Norwegian stockfish, and dried fish processed hygienically in Aba and delivered nationwide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} antialiased`}>
      <body className="min-h-screen bg-background text-on-surface selection:bg-secondary selection:text-on-secondary">
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <ReferralProvider>
                <CartProvider>
                  <ScrollRestoration />
                  <Navbar />
                  <div className="min-h-screen">{children}</div>
                  <Footer />
                  <WhatsAppButton />
                </CartProvider>
              </ReferralProvider>
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
