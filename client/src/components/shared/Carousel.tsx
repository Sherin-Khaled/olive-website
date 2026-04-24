import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export interface CarouselItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface Props {
  items: CarouselItem[];
  autoPlayMs?: number;
}

type Slot = "left" | "center" | "right" | "hidden";

const slotProps: Record<Slot, { x: string; y: number; scale: number; opacity: number; zIndex: number }> = {
  center: { x: "0%", y: 0, scale: 1, opacity: 1, zIndex: 30 },
  left: { x: "-130%", y: 100, scale: 0.7, opacity: 0.8, zIndex: 10 },
  right: { x: "130%", y: 100, scale: 0.7, opacity: 0.8, zIndex: 10 },
  hidden: { x: "0%", y: 0, scale: 0.5, opacity: 0, zIndex: 0 },
};

const TRANSITION = { duration: 0.7, ease: [0.42, 0, 0.58, 1] as [number, number, number, number] };

/**
 * Product Range carousel.
 * - Absolute-positioned stage; one item is "center" (large, top), one "left",
 *   one "right" (smaller, lower, partially offset). All others hidden.
 * - Only the center item shows title and description.
 * - 3-second autoplay, arrow + drag/swipe support.
 */
export function Carousel({ items, autoPlayMs = 3000 }: Props) {
  const { t, dir } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  const next = useCallback(() => setIndex(i => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex(i => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(next, autoPlayMs);
    return () => clearInterval(id);
  }, [next, autoPlayMs, paused, total]);

  const slotFor = (i: number): Slot => {
    if (i === index) return "center";
    if (i === (index - 1 + total) % total) return dir === "rtl" ? "right" : "left";
    if (i === (index + 1) % total) return dir === "rtl" ? "left" : "right";
    return "hidden";
  };

  const ArrowPrev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const ArrowNext = dir === "rtl" ? ChevronLeft : ChevronRight;
  const center = items[index];

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="carousel-products"
    >
      {/* Stage */}
      <div className="relative mx-auto h-[420px] w-full max-w-[1100px] overflow-hidden sm:h-[460px] lg:h-[500px]">
        {/* Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          data-testid="button-carousel-prev"
          className="absolute left-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:left-4"
        >
          <ArrowPrev className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next"
          data-testid="button-carousel-next"
          className="absolute right-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:right-4"
        >
          <ArrowNext className="h-6 w-6" />
        </button>

        {/* Drag layer */}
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
          {items.map((item, i) => {
            const slot = slotFor(i);
            const props = slotProps[slot];
            return (
              <motion.div
                key={item.id}
                className="absolute left-1/2 top-0 flex flex-col items-center"
                initial={false}
                animate={{
                  x: `calc(-50% + ${props.x})`,
                  y: props.y,
                  scale: props.scale,
                  opacity: props.opacity,
                }}
                style={{ zIndex: props.zIndex }}
                transition={TRANSITION}
                aria-hidden={slot !== "center"}
              >
                <img
                  src={item.image}
                  alt={slot === "center" ? item.title : ""}
                  className="h-[300px] w-auto object-contain sm:h-[340px] lg:h-[380px]"
                  draggable={false}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Center text (only for active) */}
      <div className="mt-4 min-h-[110px] text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={center.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-semibold text-[#516228]">
              {center.title}
            </h3>
            <p className="mx-auto mt-2 max-w-md [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {center.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-8 bg-[#4f6027]" : "w-2 bg-[#4f6027]/30 hover:bg-[#4f6027]/50"
            }`}
            data-testid={`button-carousel-dot-${i}`}
          />
        ))}
      </div>

      <p className="mt-3 text-center [font-family:'Inter',Helvetica] text-xs text-neutral-500">
        {t("common.dragSwipe")}
      </p>
    </div>
  );
}
