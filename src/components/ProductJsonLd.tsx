import { JAR_PRICE_CENTS } from "@/lib/pricing";
import { site } from "@/lib/site";

// Structured data that tells search engines this page is about a product and its price.
// Ratings are left out on purpose: the reviews on this page are sample content.
export function ProductJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Evenfall Night Recovery",
    description:
      "A caffeine-free evening drink mix with magnesium, glycine and tart cherry. A fictional product made for a portfolio demo.",
    brand: { "@type": "Brand", name: "Evenfall" },
    image: `${site.url}/opengraph-image`,
    offers: {
      "@type": "Offer",
      price: (JAR_PRICE_CENTS / 100).toFixed(2),
      priceCurrency: "AUD",
      url: `${site.url}/#shop`,
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops the JSON from ever closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
