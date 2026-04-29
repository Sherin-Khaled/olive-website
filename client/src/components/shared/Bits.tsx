import { ReactNode } from "react";
import { Check } from "lucide-react";

export const BRAND_GREEN = "#4F6027";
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
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  testId?: string;
  asLink?: boolean;
}) {
  const cls = `inline-flex items-center justify-center rounded-md px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(79,96,39,0.55)] transition-transform hover:scale-[1.02] ${className}`;
  if (asLink) {
    return (
      <span className={cls} style={{ background: BRAND_GRADIENT }} data-testid={testId}>
        {children}
      </span>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={cls}
      style={{ background: BRAND_GRADIENT }}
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
  const cls = `inline-flex cursor-pointer items-center justify-center rounded-md bg-[#4f6027] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-[#3f4d1f] ${className}`;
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

export function StatCard({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  return (
    <div className="text-center" data-testid={`stat-${value}`}>
      <div
        className={`[font-family:'EB_Garamond',Helvetica] text-5xl font-medium leading-tight sm:text-6xl ${
          dark ? "text-white" : "text-[#4f6027]"
        }`}
      >
        {value}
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
  code,
  desc,
  logo,
  transparent = false,
}: {
  code: string;
  desc: string;
  logo?: string;
  transparent?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center rounded-xl p-6 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        transparent ? "bg-transparent" : "border border-neutral-200 bg-white shadow-sm"
      }`}
      data-testid={`cert-${code.toLowerCase().replace(/\s+/g, "-")}`}
    >

      {/* 🔹 Logo / Fallback */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#5E712E]">
        {logo ? (
          <img
            src={logo}
            alt={code}
            className="h-8 w-8 object-contain"
          />
        ) : (
          <Check className="h-5 w-5 text-white" />
        )}
      </div>

      {/* 🔹 Text */}
      <h3 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
        {code}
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
                  Step {i + 1}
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
                Step {i + 1}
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
          <img src={image} alt={label} className="h-24 w-24 object-contain" />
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
        className="mt-4 inline-flex items-center justify-center rounded-md border border-[#4f6027] px-4 py-2 [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] transition-colors hover:bg-[#4f6027] hover:text-white"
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
}: {
  icon: ReactNode;
  title: string;
  lines: string[];
}) {
  return (
    <div className="flex flex-col items-center text-center" data-testid={`info-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <IconCircle>{icon}</IconCircle>
      <h4 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{title}</h4>
      <div className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
}

export function MiniProductCard({
  title,
  note,
  image,
  transparent = false,
}: {
  title: string;
  note: string;
  image: string;
  transparent?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        transparent ? "bg-transparent" : "bg-white shadow-sm"
      }`}
      data-testid={`product-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className={`flex h-44 items-center justify-center p-4 ${transparent ? "" : "bg-white"}`}>
        <img
          src={image}
          alt={title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="px-4 pb-5">
        <h4 className="[font-family:'EB_Garamond',Helvetica] text-lg font-medium text-neutral-900">{title}</h4>
        <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{note}</p>
        <button
          className="mt-4 w-full rounded-md py-2 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-transform hover:scale-[1.02]"
          style={{ background: BRAND_GRADIENT }}
        >
          View Details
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
