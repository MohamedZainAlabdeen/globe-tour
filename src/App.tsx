import { MotionConfig } from "motion/react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Packages } from "./components/sections/packages";
import { Support } from "./components/sections/support";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Packages />
        <Support />
      </main>
      <Footer />
    </MotionConfig>
  );
}
