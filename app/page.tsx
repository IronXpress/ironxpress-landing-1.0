import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Tracking } from "@/components/Tracking";
import { Pricing } from "@/components/Pricing";
import { Why } from "@/components/Why";
import { Coverage } from "@/components/Coverage";
import { AppBand } from "@/components/AppBand";
import { Faq } from "@/components/Faq";
import { Final } from "@/components/Final";
import { RevealObserver } from "@/components/Effects";
import { BrandSwitcher } from "@/components/BrandSwitcher";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Tracking />
        <Pricing />
        <Why />
        <Coverage />
        <AppBand />
        <Faq />
      </main>
      <Final />
      <RevealObserver />
      <BrandSwitcher />
    </>
  );
}
