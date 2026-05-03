import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Features } from "@/components/features";
import { Marquee } from "@/components/marquee";
import { Globe } from "@/components/globe";
import { Spotlight } from "@/components/spotlight";
import { Showcase } from "@/components/showcase";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Stats />
        <Features />
        <Marquee />
        <Globe />
        <Spotlight />
        <Showcase />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
