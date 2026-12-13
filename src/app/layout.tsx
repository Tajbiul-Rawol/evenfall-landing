import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { instrumentSerif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evenfall Night Recovery · portfolio demo",
  description:
    "Portfolio demo: a launch page for a fictional evening drink mix, built with Next.js, TypeScript and Tailwind CSS.",
};

export const viewport: Viewport = {
  themeColor: "#05050a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${GeistSans.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-dvh bg-night-950 font-sans text-zinc-100 antialiased">
        <a
          href="#main"
          className="sr-only rounded-full bg-white px-4 py-2 text-sm font-semibold text-night-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
