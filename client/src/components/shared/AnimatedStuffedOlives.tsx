import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const oliveImage = "/products/olive-stand.png";

const fillingImages = [
  { src: "/figmaAssets/jalepeno-1.png", width: 444, height: 304 },
  { src: "/figmaAssets/jalepeno-3.png", width: 418, height: 401 },
  { src: "/figmaAssets/jalepeno-4-optimized.png", width: 640, height: 333 },
  { src: "/figmaAssets/jalepeno-2-1-optimized.png", width: 640, height: 640 },
];

export function AnimatedStuffedOlives() {
  const { dir } = useLanguage();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [reverse, setReverse] = useState(false);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const ArrowPrev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const ArrowNext = dir === "rtl" ? ChevronLeft : ChevronRight;

  const isRtl = dir === "rtl";
  const moveForward = reverse ? isRtl : !isRtl;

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

  return (
    <div
      ref={rootRef}
      className="relative mt-12 w-full overflow-hidden"
      data-testid="carousel-stuffed"
      data-no-reveal="true"
    >
      <div className="relative h-[250px] w-full overflow-hidden sm:h-[285px] lg:h-[320px]">
        <button
          type="button"
          onClick={() => setReverse(true)}
          aria-label="Previous filling"
          data-testid="button-stuffed-prev"
          className="absolute left-2 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:left-4 sm:h-11 sm:w-11"
        >
          <ArrowPrev className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        <div className="pointer-events-none absolute inset-x-12 top-1/2 z-10 -translate-y-1/2 overflow-visible sm:inset-x-20">
          <div
            className="stuffed-olives-track flex w-max items-center"
            style={{
              animationDirection: moveForward ? "normal" : "reverse",
              animationPlayState: inView ? "running" : "paused",
            }}
          >
            {[0, 1].map(group => (
              <div key={group} className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-24 lg:pr-24">
                {fillingImages.map(image => (
                  <div
                    key={`${image.src}-${group}`}
                    className="flex h-[78px] w-[112px] shrink-0 items-center justify-center sm:h-[92px] sm:w-[138px] lg:h-[108px] lg:w-[160px]"
                  >
                    {hasEntered ? (
                      <img
                        src={image.src}
                        alt=""
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain "
                        draggable={false}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          {hasEntered ? (
            <img
              src={oliveImage}
              alt="Stuffed Egyptian olive"
              width={507}
              height={529}
              loading="lazy"
              decoding="async"
              className="h-[96px] w-auto object-contain drop-shadow-[0_20px_34px_rgba(79,96,39,0.22)] sm:h-[118px] lg:h-[140px]"
              draggable={false}
              data-testid="img-stuffed-fixed-olive"
            />
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setReverse(false)}
          aria-label="Next filling"
          data-testid="button-stuffed-next"
          className="absolute right-2 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4f6027] shadow-md backdrop-blur transition-colors hover:bg-white sm:right-4 sm:h-11 sm:w-11"
        >
          <ArrowNext className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      </div>
    </div>
  );
}
