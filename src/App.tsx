import { Rocket } from "lucide-react";
import { motion } from "motion/react";
import { Route, Routes } from "react-router";
import { cn } from "@/lib/utils";

function Home() {
  return (
    <main className="grid min-h-screen place-items-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("flex items-center gap-3 text-4xl font-bold")}
      >
        <Rocket /> Ready
      </motion.h1>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
