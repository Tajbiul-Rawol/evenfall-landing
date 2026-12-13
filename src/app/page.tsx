import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main id="main">
        <Hero />
      </main>
    </>
  );
}
