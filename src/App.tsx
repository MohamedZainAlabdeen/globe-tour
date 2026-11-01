import { MotionConfig } from "motion/react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Packages } from "./components/sections/packages";
import { Support } from "./components/sections/support";
import { Testimonials } from "./components/sections/testimonials";
import { Partners } from "./components/sections/partners";
import { Faq } from "./components/sections/faq";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="focus:bg-brand sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-60 focus:rounded-xl focus:px-5 focus:py-3 focus:text-white"
      >
        انتقل إلى المحتوى
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Packages />
        <Testimonials />
        <Partners />
        <Faq />
        <Support />
      </main>
      <Footer />
    </MotionConfig>
  );
}
