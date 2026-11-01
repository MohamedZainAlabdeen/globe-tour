import { Suspense } from "react";
import { MotionConfig } from "motion/react";
import { Outlet } from "react-router";
import { Spinner } from "@/components/ui/spinner";
import { Footer } from "./footer";
import { Header } from "./header";
import { ScrollManager } from "./scroll-manager";

export function RootLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="focus:bg-brand sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-60 focus:rounded-xl focus:px-5 focus:py-3 focus:text-white"
      >
        انتقل إلى المحتوى
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Suspense
          fallback={
            <div className="grid min-h-[60vh] place-items-center">
              <Spinner className="size-10" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  );
}
