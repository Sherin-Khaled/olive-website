import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const centerImage = "/figmaAssets/jalepeno-1.png";
const rotatingImages = [
  "/figmaAssets/jalepeno-3.png",
  "/figmaAssets/jalepeno-4.png",
  "/figmaAssets/jalepeno-2-1.png",
];

/**
 * Center image stays large and static; background images rotate behind
 * with a smooth fade/slide animation, looping infinitely.
 */
export function AnimatedStuffedOlives() {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setBgIndex(i => (i + 1) % rotatingImages.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto mt-12 flex h-[280px] w-full max-w-[820px] items-end justify-center sm:h-[340px] lg:mt-[98px] lg:h-[380px]">
      {/* Rotating background images */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgIndex}
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            animate={{ opacity: 0.55, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.05, x: -40 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full items-end justify-between px-2 sm:px-8"
          >
            <img
              src={rotatingImages[bgIndex]}
              alt=""
              aria-hidden="true"
              className="h-[110px] w-auto object-contain blur-[1px] sm:h-[150px] lg:h-[180px]"
            />
            <img
              src={rotatingImages[(bgIndex + 1) % rotatingImages.length]}
              alt=""
              aria-hidden="true"
              className="h-[100px] w-auto object-contain blur-[1px] sm:h-[140px] lg:h-[170px]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center image (always visible) */}
      <motion.img
        src={centerImage}
        alt="Featured stuffed olive"
        className="relative z-10 h-[200px] w-auto object-contain drop-shadow-[0_20px_30px_rgba(79,96,39,0.25)] sm:h-[260px] lg:h-[320px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05 }}
        data-testid="img-stuffed-olive-center"
      />

      {/* Indicator dots */}
      <div className="absolute -bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {rotatingImages.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === bgIndex ? "w-6 bg-[#4f6027]" : "w-1.5 bg-[#4f6027]/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
