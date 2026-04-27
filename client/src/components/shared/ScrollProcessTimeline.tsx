import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValueEvent,
} from "framer-motion";

export type ProcessStep = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  icon: React.ReactNode;
};

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showBottomProgress, setShowBottomProgress] = useState(true);
  const hideTimerRef = useRef<number | null>(null);

  const lastIdx = steps.length - 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const bottomScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", latest => {
    const idx = Math.min(Math.floor(latest * steps.length), lastIdx);

    setCurrentStepIndex(prev => (prev === idx ? prev : idx));

    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    if (idx === lastIdx) {
      hideTimerRef.current = window.setTimeout(() => {
        setShowBottomProgress(false);
      }, 450);
    } else {
      setShowBottomProgress(true);
    }
  });

  const scrollToStep = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const totalScrollable = el.offsetHeight - window.innerHeight;

    const progress = steps.length <= 1 ? 0 : idx / (steps.length - 1);
    const targetY = top + totalScrollable * progress;

    window.scrollTo({ top: targetY, behavior: "smooth" });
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
                  <img
                    src={step.imageSrc}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop / Tablet */}
      <div ref={containerRef} className="relative hidden h-[400vh] bg-white md:block">
        <div className="sticky top-0 h-screen">
          <div className="mx-auto h-full w-full px-4 sm:px-6 lg:px-20">
            <div className="flex h-full flex-col justify-center">
              <div className="grid items-start gap-10 md:grid-cols-2">
                {/* Left */}
                <div className="grid grid-cols-[64px_1fr] items-start gap-4">
                  {/* Timeline Rail */}
                  <div className="relative flex flex-col items-center" aria-label="Process steps">
                    <div className="absolute bottom-[24px] top-[24px] w-[2px] bg-[#4F6027]/30" />

                    <motion.div
                      className="absolute bottom-[24px] top-[24px] w-[2px] origin-top bg-[#4F6027]"
                      style={{ scaleY: railScaleY }}
                    />

                    <div className="flex flex-col items-center gap-[56px]">
                      {steps.map((step, i) => {
                        const isActive = i === currentStepIndex;
                        const isVisited = i < currentStepIndex;

                        return (
                          <button
                            key={step.title}
                            type="button"
                            onClick={() => scrollToStep(i)}
                            className="relative flex h-[48px] w-[48px] cursor-pointer items-center justify-center"
                            aria-current={isActive ? "step" : undefined}
                            aria-label={`Go to step ${i + 1}`}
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
                          </button>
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
                        <img
                          src={steps[currentStepIndex].imageSrc}
                          alt={steps[currentStepIndex].title}
                          className="h-auto w-full object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Progress */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30">
              <div className="relative h-[3px] w-full">
                <motion.div
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#4F6027] transition-opacity duration-700 ${
                    showBottomProgress ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ scaleX: bottomScaleX }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}