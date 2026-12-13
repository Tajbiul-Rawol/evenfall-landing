import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Formula } from "@/components/Formula";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ProductJsonLd } from "@/components/ProductJsonLd";
import { Reviews } from "@/components/Reviews";
import { Ritual } from "@/components/Ritual";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { MobileBuyBar } from "@/components/shop/MobileBuyBar";
import { Offer } from "@/components/shop/Offer";
import { ShopProvider } from "@/components/shop/ShopProvider";

export default function Home() {
  return (
    <ShopProvider>
      <ProductJsonLd />
      <AnnouncementBar />
      <Nav />
      <main id="main">
        <Hero />
        <Ritual />
        <Formula />
        <Offer />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <CartDrawer />
      <MobileBuyBar />
    </ShopProvider>
  );
}
