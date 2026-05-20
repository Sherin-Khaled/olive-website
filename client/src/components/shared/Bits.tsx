import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Check } from "lucide-react";
import { useInquiry } from "@/lib/InquiryContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export const BRAND_GREEN = "#4F6027";
export const BRAND_DARK = "#1F3D2B";
export const BRAND_LIGHT = "#F4F6EE";
export const BRAND_OLIVE = "#D0D8B6";
export const BRAND_GRADIENT = "linear-gradient(45deg, #4F6027, #6B8035)";

export function IconCircle({
  children,
  size = "md",
  className = "",
}: {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-12 w-12";
  return (
    <div
      className={`inline-flex flex-shrink-0 items-center justify-center rounded-full text-white shadow-[0_6px_12px_-4px_rgba(79,96,39,0.45)] ${sizeClass} ${className}`}
      style={{ background: BRAND_GRADIENT }}
    >
      {children}
    </div>
  );
}

export function GradientButton({
  children,
  onClick,
  type = "button",
  className = "",
  testId,
  asLink = false,
  variant = "solid",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  testId?: string;
  asLink?: boolean;
  variant?: "solid" | "gradient";
}) {
  const cls = `inline-flex items-center justify-center rounded-md px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(31,61,43,0.55)] transition-transform hover:scale-[1.02] ${className}`;
  const style = variant === "gradient" ? { background: BRAND_GRADIENT } : undefined;
  const solidClass = variant === "gradient" ? "" : " bg-[#1F3D2B] hover:bg-[#172e20]";
  if (asLink) {
    return (
      <span className={`${cls}${solidClass}`} style={style} data-testid={testId}>
        {children}
      </span>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${cls}${solidClass}`}
      style={style}
      data-testid={testId}
    >
      {children}
    </button>
  );
}

export function SolidButton({
  children,
  onClick,
  type = "button",
  className = "",
  testId,
  asLink = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  testId?: string;
  asLink?: boolean;
}) {
  const cls = `inline-flex cursor-pointer items-center justify-center rounded-md bg-[#1F3D2B] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(31,61,43,0.65)] transition-all hover:scale-[1.02] hover:bg-[#172e20] ${className}`;
  if (asLink) {
    return (
      <span className={cls} data-testid={testId}>
        {children}
      </span>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={cls}
      data-testid={testId}
    >
      {children}
    </button>
  );
}

type ParsedStatValue = {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
};

function parseStatValue(value: string): ParsedStatValue | null {
  const match = value.trim().match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, rawTarget, suffix] = match;
  const target = Number(rawTarget);
  if (!Number.isFinite(target)) return null;

  const decimals = rawTarget.includes(".") ? rawTarget.split(".")[1].length : 0;
  return { prefix, target, suffix, decimals };
}

function formatStatValue(parsed: ParsedStatValue, value: number) {
  const number =
    parsed.decimals > 0
      ? value.toFixed(parsed.decimals)
      : Math.round(value).toLocaleString("en-US");

  return `${parsed.prefix}${number}${parsed.suffix}`;
}

function useCountUpValue(value: string, enabled: boolean) {
  const ref = useRef<HTMLDivElement | null>(null);
  const parsed = useMemo(() => parseStatValue(value), [value]);
  const startValue = parsed ? Math.min(1, parsed.target) : 0;
  const [displayValue, setDisplayValue] = useState(
    enabled && parsed ? formatStatValue(parsed, startValue) : value
  );
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!enabled || !parsed) {
      setDisplayValue(value);
      return;
    }

    setDisplayValue(formatStatValue(parsed, startValue));
    setStarted(false);
  }, [enabled, parsed, startValue, value]);

  useEffect(() => {
    if (!enabled || !parsed) return;

    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setDisplayValue(value);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const rect = entry.boundingClientRect;
        const shouldStart =
          entry.isIntersecting &&
          rect.top <= viewportHeight * 0.78 &&
          rect.bottom > 0;

        if (!shouldStart) return;

        setStarted(true);
        observer.disconnect();
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -18% 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, parsed, value]);

  useEffect(() => {
    if (!enabled || !parsed || !started) return;

    const from = startValue;
    const to = parsed.target;
    const duration = 1700;
    let frame = 0;
    let startTime: number | null = null;

    const tick = (time: number) => {
      if (startTime === null) startTime = time;

      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * eased;

      setDisplayValue(formatStatValue(parsed, current));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
        return;
      }

      setDisplayValue(value);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [enabled, parsed, startValue, started, value]);

  return { ref, displayValue };
}

export function StatCard({
  value,
  label,
  dark = false,
  countUp = false,
}: {
  value: string;
  label: string;
  dark?: boolean;
  countUp?: boolean;
}) {
  const { ref, displayValue } = useCountUpValue(value, countUp);

  return (
    <div className="text-center" data-testid={`stat-${value}`}>
      <div
        ref={ref}
        className={`[font-family:'EB_Garamond',Helvetica] text-5xl font-medium leading-tight sm:text-6xl ${
          dark ? "text-white" : "text-[#4f6027]"
        }`}
      >
        {displayValue}
      </div>
      <div
        className={`mt-2 [font-family:'Inter',Helvetica] text-sm ${
          dark ? "text-white/80" : "text-neutral-600"
        }`}
      >
        {label}
      </div>
    </div>
  );
}

export function CertCard({
  title,
  desc,
  logo,
  transparent = false,
  testId,
}: {
  title: string;
  desc: string;
  logo?: string;
  transparent?: boolean;
  testId?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center rounded-xl p-6 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        transparent ? "bg-transparent" : "border border-neutral-200 bg-white shadow-sm"
      }`}
      data-testid={testId}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#5E712E]">
        {logo ? (
          <img
            src={logo}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-8 w-8 object-contain"
          />
        ) : (
          <Check className="h-5 w-5 text-white" />
        )}
      </div>

      <h3 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
        {title}
      </h3>

      <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">
        {desc}
      </p>
    </div>
  );
}
export function StepCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center" data-testid={`step-${title.toLowerCase()}`}>
      <IconCircle size="lg">{icon}</IconCircle>
      <h4 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{title}</h4>
      {description && (
        <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{description}</p>
      )}
    </div>
  );
}

/**
 * Horizontal timeline with green gradient circles connected by a continuous line.
 * On mobile collapses into a vertical timeline.
 */
export function Timeline({
  steps,
}: {
  steps: { icon: ReactNode; title: string; description?: string }[];
}) {
  const { t } = useLanguage();
  return (
    <div className="relative w-full">
      {/* Desktop: horizontal */}
      <div className="hidden md:block">
        <div className="relative">
          {/* connecting line */}
          <div
            className="absolute left-0 right-0 top-7 h-[2px]"
            style={{ background: "linear-gradient(90deg, rgba(79,96,39,0.15), rgba(79,96,39,0.55), rgba(79,96,39,0.15))" }}
          />
          <div className={`grid gap-8`} style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            {steps.map((s, i) => (
              <div key={s.title} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 bg-white p-1 rounded-full">
                  <IconCircle size="lg">
                    <span className="relative flex items-center justify-center">{s.icon}</span>
                  </IconCircle>
                </div>
                <div className="mt-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#4f6027] px-2 [font-family:'Inter',Helvetica] text-xs font-semibold text-white">
                  {t("common.step")} {i + 1}
                </div>
                <h4 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{s.title}</h4>
                {s.description && (
                  <p className="mt-1 max-w-[220px] [font-family:'Inter',Helvetica] text-xs text-neutral-500">{s.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Mobile: vertical */}
      <div className="md:hidden">
        <div className="relative space-y-6 pl-12">
          <div
            className="absolute left-[22px] top-2 bottom-2 w-[2px]"
            style={{ background: "linear-gradient(180deg, rgba(79,96,39,0.6), rgba(79,96,39,0.2))" }}
          />
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              <div className="absolute -left-12 top-0">
                <IconCircle size="md">{s.icon}</IconCircle>
              </div>
              <div className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#4f6027] px-2 [font-family:'Inter',Helvetica] text-[10px] font-semibold text-white">
                {t("common.step")} {i + 1}
              </div>
              <h4 className="mt-1 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{s.title}</h4>
              {s.description && (
                <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{s.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SizeCard({
  label,
  sub,
  image,
  transparent = false,
}: {
  label: string;
  sub: string;
  image?: string;
  transparent?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        transparent ? "bg-transparent" : "border border-neutral-200 bg-white shadow-sm"
      }`}
      data-testid={`size-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      <div className={`flex h-32 items-center justify-center ${transparent ? "" : "bg-neutral-100"}`}>
        {image ? (
          <img src={image} alt={label} loading="lazy" decoding="async" className="h-24 w-24 object-contain" />
        ) : (
          <div className="h-20 w-16 rounded-md bg-gradient-to-b from-neutral-300 to-neutral-400" />
        )}
      </div>
      <div className="px-3 py-3">
        <div className="[font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{label}</div>
        <div className="mt-0.5 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{sub}</div>
      </div>
    </div>
  );
}

export function ContactOptionCard({
  icon,
  title,
  description,
  value,
  cta,
  href,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  value: string;
  cta: string;
  href: string;
}) {
  return (
    <div
      className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
      data-testid={`contact-option-${title.toLowerCase()}`}
    >
      <IconCircle>{icon}</IconCircle>
      <h3 className="mt-3 [font-family:'Inter',Helvetica] text-lg font-semibold text-neutral-900">{title}</h3>
      <p className="mt-1 [font-family:'Inter',Helvetica] text-sm text-neutral-500">{description}</p>
      <p className="mt-2 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">{value}</p>
      <a
        href={href}
        className="mt-4 inline-flex items-center justify-center rounded-md border border-[#1F3D2B] px-4 py-2 [font-family:'Inter',Helvetica] text-sm font-medium text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B] hover:text-white"
        data-testid={`button-contact-${title.toLowerCase()}`}
      >
        {cta}
      </a>
    </div>
  );
}

export function ContactInfoCard({
  icon,
  title,
  lines,
  href,
}: {
  icon: ReactNode;
  title: string;
  lines: string[];
  href?: string;
}) {
  const content = (
    <>
      <IconCircle>{icon}</IconCircle>
      <h4 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{title}</h4>
      <div className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center text-center"
        data-testid={`info-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex flex-col items-center text-center" data-testid={`info-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      {content}
    </div>
  );
}

export function MiniProductCard({
  id: propId,
  title,
  note,
  image,
  transparent = false,
  balanced = false,
}: {
  id?: string;
  title: string;
  note: string;
  image: string;
  transparent?: boolean;
  balanced?: boolean;
}) {
  const { addItem, hasItem, removeItem } = useInquiry();
  const [, setLocation] = useLocation();
  const id = propId ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const selected = hasItem(id);

  const { t } = useLanguage();

  return (
    <div
      onClick={() => setLocation(`/product/${id}`)}
      className={`overflow-hidden rounded-xl text-center transition-all duration-300 ease-out hover:-translate-y-1 ${
        balanced ? "flex h-full flex-col border-0 bg-white shadow-none outline-none ring-0 hover:shadow-none" : transparent ? "bg-transparent hover:shadow-lg" : "bg-white shadow-sm hover:shadow-lg"
      } cursor-pointer`}
      data-testid={`product-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className={`flex h-44 items-center justify-center p-4 ${transparent ? "" : "bg-white"}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className={`px-4 pb-5 ${balanced ? "flex flex-1 flex-col" : ""}`}>
        <h4 className="[font-family:'EB_Garamond',Helvetica] text-lg font-medium text-neutral-900">{title}</h4>
        <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{note}</p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (selected) {
              removeItem(id);
              return;
            }

            addItem({ id, title, note, image });
          }}
          className={`${balanced ? "mt-4" : "mt-4"} w-full rounded-md py-2 [font-family:'Inter',Helvetica] text-sm font-medium transition-all hover:scale-[1.02] ${
            selected
              ? "border border-[#1F3D2B] bg-white text-[#1F3D2B] hover:bg-[#F4F6EE]"
              : "bg-[#1F3D2B] text-white hover:bg-[#172e20]"
          }`}
        >
          {selected ? t("common.removeFromInquiry") : t("common.addToInquiry")}
        </button>
      </div>
    </div>
  );
}

/**
 * Reusable dark CTA section with brand gradient background.
 */
export function GradientCTA({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
      <div className="mx-auto w-full max-w-[1248px] text-center text-white">
        <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{title}</h2>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">{subtitle}</p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
