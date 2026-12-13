import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/lib/site";
import { instrumentSerif } from "./fonts";
import "./globals.css";

const title = "Evenfall Night Recovery · portfolio demo";

export const metadata: Metadata = {
  // Turns relative URLs (canonical, share image) into full ones on the deployed site.
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  authors: [{ name: site.author, url: "https://github.com/Tajbiul-Rawol" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Evenfall (portfolio demo)",
    title,
    description: site.description,
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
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
