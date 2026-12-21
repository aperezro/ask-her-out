import { useState, useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import Fireworks from "@fireworks-js/react";
import Image from "next/image";
import { basePath, photos } from "@/photos";

const playfairDisplay = Playfair_Display({
  display: "swap",
  subsets: ["latin"],
});

export default function ValentinesProposal() {
  const [step, setStep] = useState(0);
  const [position, setPosition] = useState<{
    top: string;
    left: string;
    translate: string;
  } | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);

  const getRandomPosition = () => {
    // Keep the moving button inside the space below the question and above Yes.
    const x = Math.random() * 100;
    return { top: `${Math.random() * 45}%`, left: `${x}%`, translate: `-${x}%` };
  };

  useEffect(() => {
    if (step < 2) {
      // Change step after 5 seconds
      const timer = setTimeout(() => {
        setStep((prevStep) => prevStep + 1);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleYesClick = () => {
    setShowFireworks(true);
    setStep(3);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.h2
            key="step-0"
            className={`text-4xl font-semibold mb-4 ${playfairDisplay.className}`}
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Congratulations! You have completed the game.
          </motion.h2>
        )}
        {step === 1 && (
          <motion.h2
            key="step-1"
            className={`text-4xl font-semibold mb-4 ${playfairDisplay.className}`}
            transition={{ duration: 3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            I have a surprise for you!
          </motion.h2>
        )}
        {step === 2 && (
          <motion.div
            key="step-2"
            transition={{ duration: 3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex w-full flex-col items-center"
          >
            {/* Image Grid Background */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-3 sm:grid-cols-3 sm:grid-rows-2 opacity-10">
              {photos.map((src) => (
                <div key={src} className="relative h-full">
                  <Image
                    src={src}
                    alt=""
                    sizes="(max-width: 639px) 50vw, 33vw"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <h2
              className={`text-balance text-3xl sm:text-5xl font-semibold mb-8 ${playfairDisplay.className}`}
            >
              Katie, will you be my valentine?
            </h2>
            <div className="relative flex w-full max-w-3xl flex-col items-center">
              <Image
                src={`${basePath}/sad_hamster.png`}
                alt="Sad Hamster"
                className="h-[200px] w-[200px] object-contain"
                width={200}
                height={200}
              />
              <div className="flex flex-wrap justify-center gap-4 mt-10">
                <button
                  className="whitespace-nowrap px-3 sm:px-6 py-2 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={handleYesClick}
                >
                  Yes, I will! 🥰
                </button>
                <button
                  className="whitespace-nowrap px-3 sm:px-6 py-2 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl hover:from-gray-600 hover:to-gray-700 transform hover:scale-95 transition-all duration-300 shadow-lg"
                  style={position ? { position: "absolute", ...position } : undefined}
                  onMouseEnter={() => setPosition(getRandomPosition())}
                  onClick={() => setPosition(getRandomPosition())}
                >
                  Fuh No, I won&apos;t 😢
                </button>
              </div>
            </div>
          </motion.div>
        )}
        {step === 3 && (
          <motion.div
            key="step-3"
            className={`text-4xl font-semibold mb-4 flex flex-col justify-center items-center ${playfairDisplay.className}`}
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h2 className={`relative z-10 text-balance ${playfairDisplay.className}`}>
              I’m so glad you said yes! 💌
            </h2>
            <p className="relative z-10 mt-3 text-balance text-base leading-relaxed text-rose-200 sm:text-lg">
              We are going to Broadway on Feb 12
              <br />
              and on a surprise date on Feb 14!
            </p>
            <Image
              src={`${basePath}/hamster_jumping.gif`}
              alt="Happy hamster"
              width={200}
              height={200}
              unoptimized
            />
          </motion.div>
        )}
      </AnimatePresence>

      {showFireworks && (
        <div className="pointer-events-none absolute inset-0">
          <Fireworks
            options={{
              autoresize: true,
            }}
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
        </div>
      )}
    </div>
  );
}
