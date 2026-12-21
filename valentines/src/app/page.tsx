"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PhotoPairGame from "@/components/PhotoPairGame";
import ValentinesProposal from "@/components/ValentinesProposal";
import TextFooter from "@/components/TextFooter";

export default function Home() {
  const [stage, setStage] = useState<"playing" | "won" | "proposal">("playing");

  useEffect(() => {
    if (stage !== "won") return;
    const timer = setTimeout(() => setStage("proposal"), 2000);
    return () => clearTimeout(timer);
  }, [stage]);

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-black px-4 pt-4 pb-14 text-center text-white">
      {stage !== "proposal" ? (
        <motion.div
          animate={{ opacity: stage === "won" ? 0 : 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-[min(4svh,2rem)]"
        >
          <TextFooter />
          <PhotoPairGame onWin={() => setStage("won")} />
        </motion.div>
      ) : (
        <ValentinesProposal />
      )}
      <p className="absolute bottom-3 text-sm text-white/60">Made by Ale 🌀</p>
    </main>
  );
}
