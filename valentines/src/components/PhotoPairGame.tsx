"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { photos } from "@/photos";

const heartLayout = [
  [0, 1, null, 2, 3],
  [4, 5, "score", 6, 7],
  [null, 8, 9, 10, null],
  [null, null, 11, null, null],
] as const;

function shufflePairs() {
  const cards = [...photos, ...photos];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function PhotoPairGame({ onWin }: { onWin: () => void }) {
  const [cards] = useState(shufflePairs);
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);

  // Only unmatched pairs stay selected together.
  useEffect(() => {
    if (selected.length !== 2) return;
    const timer = setTimeout(() => setSelected([]), 1100);
    return () => clearTimeout(timer);
  }, [selected]);

  function flip(index: number) {
    if (selected.length === 2 || matched.includes(index) || selected.includes(index)) return;

    const first = selected[0];
    if (selected.length && cards[first] === cards[index]) {
      const next = [...matched, first, index];
      setMatched(next);
      setSelected([]);
      if (next.length === cards.length) onWin();
    } else {
      setSelected([...selected, index]);
    }
  }

  return (
    <div className="grid grid-cols-5 grid-rows-4 gap-[1.5%] w-[min(90vw,70svh,27rem)] aspect-[5/4]">
      {heartLayout.flat().map((index, slot) => {
        if (index === null) return <div key={slot} />;
        if (index === "score") {
          return (
            <div key={slot} role="status" className="relative grid place-items-center">
              <svg aria-hidden="true" className="absolute w-[85%] text-rose-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22 2.4 12.4C-4 5.7 5.6-3.1 12 4.2c6.4-7.3 16 1.5 9.6 8.2Z" />
              </svg>
              <span className="relative text-[clamp(0.75rem,3vmin,1rem)] font-bold text-rose-950">
                {matched.length / 2}/{photos.length}<span className="sr-only"> pairs matched</span>
              </span>
            </div>
          );
        }

        const found = matched.includes(index);
        const visible = found || selected.includes(index);
        return (
          <motion.button
            key={slot}
            type="button"
            aria-label={`Card ${index + 1}${found ? ", matched" : visible ? ", face up" : ""}`}
            disabled={visible || selected.length === 2}
            onClick={() => flip(index)}
            className="relative rounded-[9%] bg-gray-300 focus-visible:outline-offset-4"
            whileHover={visible ? undefined : { scale: 1.06 }}
            animate={{ rotateY: visible ? 180 : 0 }}
            transition={{ duration: 0.35 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {visible && (
              <Image
                src={cards[index]}
                alt=""
                fill
                sizes="(max-width: 480px) 17vw, 82px"
                className="rounded-[9%] object-cover"
                style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
