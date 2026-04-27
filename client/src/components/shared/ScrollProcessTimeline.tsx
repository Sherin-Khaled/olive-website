import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

export type ProcessStep = {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
};

const BRAND_GRADIENT = "linear-gradient(45deg, #4F6027, #6B8035)";

export function ScrollProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", latest => {
    const stepIndex = Math.min(
      steps.length - 1,
      Math.max(0, Math.floor(latest * steps.length))
    );

    setActiveStep(stepIndex);
  });

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[1100px]">
      {/* Desktop */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_420px] lg:gap-16">
        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-px bg-[#D0D8B6]" />

          <motion.div
            className="absolute left-6 top-0 w-px bg-[#4F6027]"
            style={{ height: progressHeight }}
          />

          <div className="space-y-20">
            {steps.map((step, index) => {
              const isActive = index === activeStep;

              return (
                <div
                  key={step.title}
                  className={`relative flex gap-6 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <div
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-md transition-transform duration-500 ${
                      isActive ? "scale-110" : "scale-100"
                    }`}
                    style={{ background: BRAND_GRADIENT }}
                  >
                    {step.icon}
                  </div>

                  <div className="pt-1">
                    <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4F6027]">
                      Step {index + 1}
                    </p>

                    <h3 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-2xl font-medium text-neutral-900">
                      {step.title}
                    </h3>

                    <p className="mt-2 max-w-md [font-family:'Inter',Helvetica] text-sm leading-relaxed text-neutral-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="sticky top-28 h-[420px] overflow-hidden rounded-2xl">
          {steps.map((step, index) => (
            <motion.img
              key={step.title}
              src={step.image}
              alt={step.title}
              className="absolute inset-0 h-full w-full object-cover"
              initial={false}
              animate={{
                opacity: index === activeStep ? 1 : 0,
                scale: index === activeStep ? 1 : 1.04,
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>

      {/* Mobile / Tablet */}
      <div className="space-y-8 lg:hidden">
        {steps.map((step, index) => (
          <div key={step.title} className="rounded-2xl bg-white/70 p-5 shadow-sm">
            <div className="mb-5 aspect-[4/3] overflow-hidden rounded-xl">
              <img src={step.image} alt={step.title} className="h-full w-full object-cover" />
            </div>

            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-md"
                style={{ background: BRAND_GRADIENT }}
              >
                {step.icon}
              </div>

              <div>
                <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4F6027]">
                  Step {index + 1}
                </p>

                <h3 className="mt-1 [font-family:'EB_Garamond',Helvetica] text-xl font-medium text-neutral-900">
                  {step.title}
                </h3>

                <p className="mt-2 [font-family:'Inter',Helvetica] text-sm leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}