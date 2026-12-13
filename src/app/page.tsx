import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { MobileBuyBar } from "@/components/shop/MobileBuyBar";
import { Offer } from "@/components/shop/Offer";
import { ShopProvider } from "@/components/shop/ShopProvider";

export default function Home() {
  return (
    <ShopProvider>
      <AnnouncementBar />
      <Nav />
      <main id="main">
        <Hero />
        <Offer />
      </main>
      <CartDrawer />
      <MobileBuyBar />
    </ShopProvider>
  );
}
