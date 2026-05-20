import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";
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
  priority?: boolean;
  showSideItems?: boolean;
}

type Slot = "left" | "center" | "right" | "hidden";

const slotProps: Record<
  Slot,
  { x: string; y: number; scale: number; opacity: number; zIndex: number }
> = {
  center: { x: "0%", y: 0, scale: 1, opacity: 1, zIndex: 30 },
  left: { x: "-132%", y: 86, scale: 0.58, opacity: 0.82, zIndex: 10 },
  right: { x: "132%", y: 86, scale: 0.58, opacity: 0.82, zIndex: 10 },
  hidden: { x: "0%", y: 0, scale: 0.45, opacity: 0, zIndex: 0 },
};

const TRANSITION = {
  duration: 0.75,
  ease: [0.42, 0, 0.58, 1] as [number, number, number, number],
};

const HIGH_PRIORITY_IMAGE_ATTRS = { fetchpriority: "high" };

export function Carousel({ items, autoPlayMs = 3000, priority = false, showSideItems = true }: Props) {
  const { t, dir } = useLanguage();
  const [, setLocation] = useLocation();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(priority);
  const total = items.length;

  useEffect(() => {
    if (index >= total) {
      setIndex(0);
    }
  }, [index, total]);

  const next = useCallback(() => {
    if (total <= 1) return;
    setIndex(i => (i + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    if (total <= 1) return;
    setIndex(i => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!inView || total <= 1) return;

    intervalRef.current = window.setInterval(() => {
      setIndex(i => (i + 1) % total);
    }, autoPlayMs);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [autoPlayMs, inView, total]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) {
          setHasEntered(true);
        }
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.15,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const slotFor = (i: number): Slot => {
    if (i === index) return "center";
    if (!showSideItems) return "hidden";
    if (i === (index - 1 + total) % total) return dir === "rtl" ? "right" : "left";
    if (i === (index + 1) % total) return dir === "rtl" ? "left" : "right";
    return "hidden";
  };

  const ArrowPrev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const ArrowNext = dir === "rtl" ? ChevronLeft : ChevronRight;

  if (!total) {
    return null;
  }

  const center = items[index];

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-hidden"
      data-testid="carousel-products"
      data-no-reveal="true"
    >
      {/* Stage */}
      <div className="relative mx-auto h-[270px] w-full overflow-hidden px-8 sm:h-[315px] lg:h-[360px]">
        {/* Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          data-testid="button-carousel-prev"
          className="absolute left-2 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white"
        >
          <ArrowPrev className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next"
          data-testid="button-carousel-next"
          className="absolute right-2 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white"
        >
          <ArrowNext className="h-5 w-5" />
        </button>

        {/* Drag layer */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) {
              dir === "rtl" ? prev() : next();
            } else if (info.offset.x > 60) {
              dir === "rtl" ? next() : prev();
            }
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          {items.map((item, i) => {
            const slot = slotFor(i);
            const props = slotProps[slot];
            const isPriorityImage = priority && i === 0;
            const shouldLoadImage = isPriorityImage || hasEntered;

            return (
              <motion.div
                key={item.id}
                className="absolute left-1/2 top-0 flex w-[220px] cursor-pointer flex-col items-center sm:w-[300px] lg:w-[380px]"
                onClick={() => {
                  if (slot !== "hidden") setLocation(`/product/${item.id}`);
                }}
                role={slot === "hidden" ? undefined : "link"}
                tabIndex={slot === "center" ? 0 : -1}
                onKeyDown={(event) => {
                  if (slot === "center" && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    setLocation(`/product/${item.id}`);
                  }
                }}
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
                {shouldLoadImage ? (
                  <img
                    src={item.image}
                    alt={slot === "center" ? t(`productsItems.${item.id}.title`) || item.title : ""}
                    width={1143}
                    height={677}
                    loading={isPriorityImage ? "eager" : "lazy"}
                    decoding="async"
                    {...(isPriorityImage ? HIGH_PRIORITY_IMAGE_ATTRS : {})}
                    className="h-[210px] w-full object-contain sm:h-[260px] lg:h-[320px]"
                    draggable={false}
                  />
                ) : (
                  <div className="h-[210px] w-full sm:h-[260px] lg:h-[320px]" aria-hidden="true" />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Center text only */}
      <div className="min-h-[92px] text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={center.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-semibold text-[#516228]">
              {t(`productsItems.${center.id}.title`) || center.title}
            </h3>

            <p className="mx-auto mt-2 max-w-md [font-family:'Inter',Helvetica] text-sm leading-relaxed text-neutral-600">
              {t(`productsItems.${center.id}.description`) || center.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${i === index
                ? "w-8 bg-[#4f6027]"
                : "w-2 bg-[#4f6027]/30 hover:bg-[#4f6027]/50"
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
