import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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

/**
 * 3-up carousel with center item enlarged, side items smaller.
 * Auto-advances and supports manual arrow + drag navigation.
 */
export function Carousel({ items, autoPlayMs = 3500 }: Props) {
  const { t, dir } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex(i => (i + 1) % items.length), [items.length]);
  const prev = useCallback(() => setIndex(i => (i - 1 + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const id = setInterval(next, autoPlayMs);
    return () => clearInterval(id);
  }, [next, autoPlayMs, paused, items.length]);

  const getDisplay = (offset: number) => items[(index + offset + items.length) % items.length];
  const left = getDisplay(-1);
  const center = getDisplay(0);
  const right = getDisplay(1);

  const ArrowPrev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const ArrowNext = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="carousel-products"
    >
      <div className="grid w-full grid-cols-[40px_minmax(0,1fr)_40px] items-center gap-4 lg:gap-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={prev}
          className="h-10 w-10 justify-self-start rounded-full p-0 text-[#4f6027] hover:bg-[#4f6027]/10"
          aria-label="Previous"
          data-testid="button-carousel-prev"
        >
          <ArrowPrev className="h-6 w-6" />
        </Button>

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) (dir === "rtl" ? prev() : next());
            else if (info.offset.x > 60) (dir === "rtl" ? next() : prev());
          }}
          className="grid cursor-grab grid-cols-1 items-end gap-8 active:cursor-grabbing md:grid-cols-3 md:gap-10 lg:gap-14"
        >
          {/* Left (smaller) */}
          <div className="hidden md:flex justify-center">
            <CarouselSlide item={left} variant="side" />
          </div>
          {/* Center (large) */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={center.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <CarouselSlide item={center} variant="center" />
            </motion.div>
          </AnimatePresence>
          {/* Right (smaller) */}
          <div className="hidden md:flex justify-center">
            <CarouselSlide item={right} variant="side" />
          </div>
        </motion.div>

        <Button
          variant="ghost"
          size="icon"
          onClick={next}
          className="h-10 w-10 justify-self-end rounded-full p-0 text-[#4f6027] hover:bg-[#4f6027]/10"
          aria-label="Next"
          data-testid="button-carousel-next"
        >
          <ArrowNext className="h-6 w-6" />
        </Button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2">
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

      <p className="mt-4 text-center [font-family:'Inter',Helvetica] text-sm text-neutral-950 opacity-50">
        {t("common.dragSwipe")}
      </p>
    </div>
  );
}

function CarouselSlide({ item, variant }: { item: CarouselItem; variant: "side" | "center" }) {
  const isCenter = variant === "center";
  return (
    <div className="flex flex-col items-center text-center">
      <div className="overflow-hidden rounded-2xl">
        <motion.img
          src={item.image}
          alt={item.title}
          className={`object-contain ${isCenter ? "h-[200px] w-auto md:h-[220px]" : "h-[120px] w-auto opacity-70"}`}
          whileHover={{ scale: 1.07 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <h3
        className={`mt-3 [font-family:'EB_Garamond',Helvetica] text-center ${
          isCenter ? "text-2xl font-semibold text-[#516228]" : "text-xl font-medium text-neutral-950"
        } leading-8`}
      >
        {item.title}
      </h3>
      <p
        className={`mt-2 max-w-[272px] text-center [font-family:'Inter',Helvetica] font-normal text-[#4a5565] ${
          isCenter ? "text-base leading-6" : "text-xs leading-5"
        }`}
      >
        {item.description}
      </p>
    </div>
  );
}
