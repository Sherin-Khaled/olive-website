import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const fillingImages = [
  "/figmaAssets/jalepeno-1.png",
  "/figmaAssets/jalepeno-3.png",
  "/figmaAssets/jalepeno-4.png",
  "/figmaAssets/jalepeno-2-1.png",
];

/**
 * Stuffed Olives horizontal slider.
 * Title/description live above (in parent). Filling images slide horizontally
 * with arrow controls. Center image is large; flanking images are smaller and
 * have no captions. Matches the agolives.com /products third-section behavior.
 */
export function AnimatedStuffedOlives() {
  const { dir } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = fillingImages.length;

  const next = useCallback(() => setIndex(i => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex(i => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [next, paused]);

  const get = (offset: number) => fillingImages[(index + offset + total) % total];

  const ArrowPrev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const ArrowNext = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <div
      className="relative mx-auto mt-12 w-full max-w-[1100px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="carousel-stuffed"
    >
      <div className="relative flex items-center justify-center">
        {/* Left arrow */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous filling"
          data-testid="button-stuffed-prev"
          className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:left-2"
        >
          <ArrowPrev className="h-6 w-6" />
        </button>

        {/* Slide track */}
        <div className="flex h-[260px] w-full items-end justify-center gap-6 overflow-hidden px-14 sm:h-[320px] sm:gap-10 lg:h-[380px] lg:gap-14">
          {/* Left side image (no caption) */}
          <motion.img
            key={`l-${index}`}
            src={get(-1)}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: dir === "rtl" ? 60 : -60, scale: 0.85 }}
            animate={{ opacity: 0.65, x: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden h-[150px] w-auto object-contain sm:block sm:h-[180px] lg:h-[220px]"
          />

          {/* Center image (no caption — title/description live above) */}
          <AnimatePresence mode="popLayout">
            <motion.img
              key={`c-${index}`}
              src={get(0)}
              alt="Featured stuffed olive"
              data-testid="img-stuffed-center"
              initial={{ opacity: 0, x: dir === "rtl" ? -80 : 80, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir === "rtl" ? 80 : -80, scale: 0.92 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-[220px] w-auto object-contain drop-shadow-[0_20px_30px_rgba(79,96,39,0.25)] sm:h-[280px] lg:h-[340px]"
            />
          </AnimatePresence>

          {/* Right side image (no caption) */}
          <motion.img
            key={`r-${index}`}
            src={get(1)}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: dir === "rtl" ? -60 : 60, scale: 0.85 }}
            animate={{ opacity: 0.65, x: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden h-[150px] w-auto object-contain sm:block sm:h-[180px] lg:h-[220px]"
          />
        </div>

        {/* Right arrow */}
        <button
          type="button"
          onClick={next}
          aria-label="Next filling"
          data-testid="button-stuffed-next"
          className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:right-2"
        >
          <ArrowNext className="h-6 w-6" />
        </button>
      </div>

      {/* Indicator dots */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {fillingImages.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to filling ${i + 1}`}
            onClick={() => setIndex(i)}
            data-testid={`button-stuffed-dot-${i}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-8 bg-[#4f6027]" : "w-2 bg-[#4f6027]/30 hover:bg-[#4f6027]/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
