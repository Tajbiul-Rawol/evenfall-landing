import type { Metadata } from "next";
import Link from "next/link";
import { Checkout } from "@/components/checkout/Checkout";
import { Logo } from "@/components/Logo";
import { Starfield } from "@/components/Starfield";
import { ShopProvider } from "@/components/shop/ShopProvider";

export const metadata: Metadata = {
  title: "Checkout · Evenfall portfolio demo",
  alternates: { canonical: "/checkout" },
  // A checkout page has nothing for search engines.
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <ShopProvider>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-night-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
          <Link href="/" aria-label="Evenfall home">
            <Logo />
          </Link>
          <Link href="/#shop" className="text-sm text-zinc-300 transition hover:text-white">
            ← Back to shop
          </Link>
        </div>
      </header>

      <main id="main" className="relative overflow-hidden">
        <Starfield />
        <div className="relative mx-auto max-w-6xl px-6 py-12 sm:py-16">
          <Checkout />
        </div>
      </main>

      <footer className="border-t border-white/[0.06] px-6 py-6 text-center text-xs text-zinc-400">
        Evenfall is not a real brand. Nothing on this page is for sale or is health advice.
      </footer>
    </ShopProvider>
  );
}
