import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Packages } from "@/components/sections/packages";
import { Partners } from "@/components/sections/partners";
import { Services } from "@/components/sections/services";
import { Support } from "@/components/sections/support";
import { Testimonials } from "@/components/sections/testimonials";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Packages />
      <Testimonials />
      <Partners />
      <Faq />
      <Support />
    </>
  );
}
