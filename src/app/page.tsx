import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Capabilities } from "@/components/sections/capabilities";
import { Statement } from "@/components/sections/statement";
import { ProductRange } from "@/components/sections/product-range";
import { Spotlight } from "@/components/sections/spotlight";
import { Industries } from "@/components/sections/industries";
import { Assurance } from "@/components/sections/assurance";
import { Stats } from "@/components/sections/stats";
import { CtaBlock } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Capabilities />
      <Statement />
      <ProductRange />
      <Spotlight />
      <Industries />
      <Assurance />
      <Stats />
      <CtaBlock />
    </>
  );
}
