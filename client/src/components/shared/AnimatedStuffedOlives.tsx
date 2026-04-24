import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const fillingImages = [
  "/figmaAssets/jalepeno-1.png",
  "/figmaAssets/jalepeno-3.png",
  "/figmaAssets/jalepeno-4.png",
  "/figmaAssets/jalepeno-2-1.png",
];

type Slot = "left" | "center" | "right" | "hidden";

const slotProps: Record<Slot, { x: string; scale: number; opacity: number; zIndex: number }> = {
  center: { x: "0%", scale: 1, opacity: 1, zIndex: 30 },
  left: { x: "-115%", scale: 0.75, opacity: 0.85, zIndex: 10 },
  right: { x: "115%", scale: 0.75, opacity: 0.85, zIndex: 10 },
  hidden: { x: "0%", scale: 0.5, opacity: 0, zIndex: 0 },
};

const TRANSITION = { duration: 0.7, ease: [0.42, 0, 0.58, 1] as [number, number, number, number] };

/**
 * Stuffed Olives carousel.
 * Title/description live in the parent (above this stage).
 * Single absolute-positioned stage where filling images animate between
 * left, center, and right slots. Side fillings are partially visible at the
 * edges. No captions on any image. Vertically centered arrows.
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
    const id = setInterval(next, 3000);
    return () => clearInterval(id);
  }, [next, paused]);

  const slotFor = (i: number): Slot => {
    if (i === index) return "center";
    if (i === (index - 1 + total) % total) return dir === "rtl" ? "right" : "left";
    if (i === (index + 1) % total) return dir === "rtl" ? "left" : "right";
    return "hidden";
  };

  const ArrowPrev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const ArrowNext = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <div
      className="relative mx-auto mt-12 w-full max-w-[1200px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="carousel-stuffed"
    >
      {/* Stage */}
      <div className="relative h-[320px] w-full overflow-hidden sm:h-[380px] lg:h-[440px]">
        {/* Left arrow */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous filling"
          data-testid="button-stuffed-prev"
          className="absolute left-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:left-4"
        >
          <ArrowPrev className="h-6 w-6" />
        </button>

        {/* Items */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) (dir === "rtl" ? prev() : next());
            else if (info.offset.x > 60) (dir === "rtl" ? next() : prev());
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          {fillingImages.map((src, i) => {
            const slot = slotFor(i);
            const props = slotProps[slot];
            return (
              <motion.div
                key={src}
                className="absolute left-1/2 top-1/2 flex items-center justify-center"
                initial={false}
                animate={{
                  x: `calc(-50% + ${props.x})`,
                  y: "-50%",
                  scale: props.scale,
                  opacity: props.opacity,
                }}
                style={{ zIndex: props.zIndex }}
                transition={TRANSITION}
                aria-hidden={slot !== "center"}
              >
                <img
                  src={src}
                  alt={slot === "center" ? "Featured stuffed olive" : ""}
                  className="h-[260px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(79,96,39,0.22)] sm:h-[320px] lg:h-[400px]"
                  draggable={false}
                  data-testid={slot === "center" ? "img-stuffed-center" : undefined}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Right arrow */}
        <button
          type="button"
          onClick={next}
          aria-label="Next filling"
          data-testid="button-stuffed-next"
          className="absolute right-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:right-4"
        >
          <ArrowNext className="h-6 w-6" />
        </button>
      </div>

      {/* Indicator dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {fillingImages.map((src, i) => (
          <button
            key={src}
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
