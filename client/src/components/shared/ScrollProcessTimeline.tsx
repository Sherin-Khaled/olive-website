import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type ProcessStep = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  videoSrc?: string;
  icon: React.ReactNode;
};

const HEADER_OFFSET = 80;
const VH_PER_STEP = 70;
const EDGE_DEADBAND = 1;
const PROGRESS_EPSILON = 0.001;

type PinState = "before" | "pinned" | "after";

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [pinState, setPinState] = useState<PinState>("before");
  const [progress, setProgress] = useState(0);
  const [showBottomProgress, setShowBottomProgress] = useState(true);
  const hideTimerRef = useRef<number | null>(null);
  const lastProgressRef = useRef(0);

  const lastIdx = steps.length - 1;

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const innerH = vh - HEADER_OFFSET;
      const totalScroll = Math.max(el.offsetHeight - innerH, 1);

      let p: number;
      let nextPin: PinState;

      if (rect.top >= HEADER_OFFSET + EDGE_DEADBAND) {
        nextPin = "before";
        p = 0;
      } else if (rect.bottom <= vh - EDGE_DEADBAND) {
        nextPin = "after";
        p = 1;
      } else {
        nextPin = "pinned";
        const scrolled = HEADER_OFFSET - rect.top;
        p = Math.min(Math.max(scrolled / totalScroll, 0), 1);
      }

      setPinState(prev => (prev === nextPin ? prev : nextPin));
      if (Math.abs(p - lastProgressRef.current) >= PROGRESS_EPSILON || p === 0 || p === 1) {
        lastProgressRef.current = p;
        setProgress(p);
      }

      const idx = Math.min(Math.floor(p * steps.length), lastIdx);
      setCurrentStepIndex(prev => (prev === idx ? prev : idx));

      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
      if (idx === lastIdx && p > 0.95) {
        hideTimerRef.current = window.setTimeout(() => {
          setShowBottomProgress(false);
        }, 450);
      } else {
        setShowBottomProgress(true);
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [steps.length, lastIdx]);

  const innerStyle: React.CSSProperties =
    pinState === "pinned"
      ? {
          position: "fixed",
          top: HEADER_OFFSET,
          left: 0,
          right: 0,
          height: `calc(100vh - ${HEADER_OFFSET}px)`,
        }
      : pinState === "after"
        ? {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: `calc(100vh - ${HEADER_OFFSET}px)`,
          }
        : {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: `calc(100vh - ${HEADER_OFFSET}px)`,
          };

  return (
    <div className="relative bg-white text-neutral-900 py-16 md:py-0">
      {/* Mobile */}
      <div className="md:hidden">
        <div className="mx-auto w-full px-4 sm:px-6">
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-[24px] bg-white/40 p-6 transition hover:bg-white/60 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#4F6027] text-white">
                    {step.icon}
                  </div>

                  <p className="[font-family:'Inter',Helvetica] text-[12px] uppercase leading-[16px] tracking-[0.14em] text-[#4F6027]">
                    {step.eyebrow}
                  </p>
                </div>

                <h3 className="mt-4 [font-family:'EB_Garamond',Helvetica] text-[22px] font-bold leading-[30px] text-neutral-900">
                  {step.title}
                </h3>

                <p className="mt-2 [font-family:'Inter',Helvetica] text-[16px] leading-[26px] text-neutral-700">
                  {step.description}
                </p>

                <div className="relative mt-4 aspect-[3/2] w-full overflow-hidden rounded-[24px] shadow-xl">
                  {step.videoSrc ? (
                    <video
                      key={step.videoSrc}
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    >
                      <source src={step.videoSrc} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={step.imageSrc}
                      alt={step.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop / Tablet */}
      <div
        ref={containerRef}
        className="relative hidden bg-white md:block"
        style={{ height: `${steps.length * VH_PER_STEP}vh` }}
      >
        <div style={innerStyle}>
          <div className="mx-auto h-full w-full px-4 sm:px-6 lg:px-20">
            <div className="flex h-full flex-col justify-center">
              <div className="grid items-start gap-10 md:grid-cols-2">
                {/* Left */}
                <div className="grid grid-cols-[64px_1fr] items-start gap-4">
                  {/* Timeline Rail */}
                  <div className="relative flex flex-col items-center" aria-label="Process steps">
                    <div className="absolute bottom-[24px] top-[24px] w-[2px] bg-[#4F6027]/30" />

                    <div
                      className="absolute bottom-[24px] top-[24px] w-[2px] origin-top bg-[#4F6027]"
                      style={{ transform: `scaleY(${progress})` }}
                    />

                    <div className="flex flex-col items-center gap-[56px]">
                      {steps.map((step, i) => {
                        const isActive = i === currentStepIndex;
                        const isVisited = i < currentStepIndex;

                        return (
                          <div
                            key={step.title}
                            className="relative flex h-[48px] w-[48px] items-center justify-center"
                            aria-current={isActive ? "step" : undefined}
                            aria-label={`Step ${i + 1}`}
                          >
                            {isActive && (
                              <div className="absolute inset-0 rounded-full border-2 border-[#4F6027]" />
                            )}

                            <div
                              className={`flex h-[40px] w-[40px] items-center justify-center rounded-full transition-colors duration-300 ${
                                isActive || isVisited ? "bg-[#4F6027]" : "bg-[#D0D8B6]"
                              }`}
                            >
                              <span
                                className={`transition-colors duration-300 ${
                                  isActive || isVisited ? "text-white" : "text-white/80"
                                }`}
                              >
                                {step.icon}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Text */}
                  <div className="relative flex h-[240px] max-w-xl items-start">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={steps[currentStepIndex]?.title ?? currentStepIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      >
                        <p className="[font-family:'Inter',Helvetica] text-[12px] uppercase leading-[16px] tracking-[0.14em] text-[#4F6027]">
                          {steps[currentStepIndex].eyebrow}
                        </p>

                        <h3 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-[28px] font-bold leading-[34px] text-neutral-900">
                          {steps[currentStepIndex].title}
                        </h3>

                        <p className="mt-4 [font-family:'Inter',Helvetica] text-[16px] leading-[28px] text-neutral-700">
                          {steps[currentStepIndex].description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Image */}
                <div className="flex justify-end">
                  <div className="w-full max-w-[420px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={steps[currentStepIndex]?.title ?? currentStepIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full overflow-hidden rounded-[24px] shadow-xl"
                      >
                        <div className="relative aspect-[4/3] w-full">
                          {steps[currentStepIndex].videoSrc ? (
                            <video
                              key={steps[currentStepIndex].videoSrc}
                              className="absolute inset-0 h-full w-full object-cover"
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                            >
                              <source src={steps[currentStepIndex].videoSrc} type="video/mp4" />
                            </video>
                          ) : (
                            <img
                              src={steps[currentStepIndex].imageSrc}
                              alt={steps[currentStepIndex].title}
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Progress */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30">
              <div className="relative h-[3px] w-full">
                <div
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#4F6027] transition-opacity duration-700 ${
                    showBottomProgress ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
