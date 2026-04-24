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
  left: { x: "-180%", scale: 0.55, opacity: 0.85, zIndex: 10 },
  right: { x: "180%", scale: 0.55, opacity: 0.85, zIndex: 10 },
  hidden: { x: "0%", scale: 0.4, opacity: 0, zIndex: 0 },
};

const TRANSITION = { duration: 0.7, ease: [0.42, 0, 0.58, 1] as [number, number, number, number] };

/**
 * Stuffed Olives carousel.
 * Title/description live in the parent (above this stage).
 * Single absolute-positioned stage where filling images animate between
 * left, center, and right slots. Side fillings are partially visible at the
 * edges. No captions on any image. Vertically centered arrows.
 * Section spans full viewport width; stage clips overflow internally.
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
      className="relative mt-10 w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="carousel-stuffed"
    >
      {/* Stage — full width, clips overflow internally */}
      <div className="relative h-[260px] w-full overflow-hidden sm:h-[300px] lg:h-[340px]">
        {/* Left arrow */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous filling"
          data-testid="button-stuffed-prev"
          className="absolute left-2 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:left-4 sm:h-11 sm:w-11"
        >
          <ArrowPrev className="h-5 w-5 sm:h-6 sm:w-6" />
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
            const isCenter = slot === "center";
            const isSide = slot === "left" || slot === "right";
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
                aria-hidden={!isCenter}
              >
                <img
                  src={src}
                  alt={isCenter ? "Featured stuffed olive" : ""}
                  className={`object-contain drop-shadow-[0_18px_28px_rgba(79,96,39,0.22)] ${
                    isSide ? "hidden sm:block" : ""
                  } ${
                    isCenter
                      ? "h-[200px] w-auto sm:h-[240px] lg:h-[280px]"
                      : "h-[180px] w-auto sm:h-[200px] lg:h-[230px]"
                  }`}
                  draggable={false}
                  data-testid={isCenter ? "img-stuffed-center" : undefined}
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
          className="absolute right-2 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:right-4 sm:h-11 sm:w-11"
        >
          <ArrowNext className="h-5 w-5 sm:h-6 sm:w-6" />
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
