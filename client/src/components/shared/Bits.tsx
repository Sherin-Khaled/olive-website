import { ReactNode } from "react";
import { Check } from "lucide-react";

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

export function CertCard({ code, desc }: { code: string; desc: string }) {
  return (
    <div
      className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
      data-testid={`cert-${code.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#e9efd6]">
        <Check className="h-6 w-6 text-[#4f6027]" />
      </div>
      <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{code}</h3>
      <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{desc}</p>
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
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[#4f6027] text-white">
        {icon}
      </div>
      <h4 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{title}</h4>
      {description && (
        <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{description}</p>
      )}
    </div>
  );
}

export function SizeCard({
  label,
  sub,
  image,
}: {
  label: string;
  sub: string;
  image?: string;
}) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-neutral-200 bg-white text-center shadow-sm transition-shadow hover:shadow-md"
      data-testid={`size-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      <div className="flex h-32 items-center justify-center bg-neutral-100">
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
      className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
      data-testid={`contact-option-${title.toLowerCase()}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#e9efd6]">
        {icon}
      </div>
      <h3 className="[font-family:'Inter',Helvetica] text-lg font-semibold text-neutral-900">{title}</h3>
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
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#e9efd6]">
        {icon}
      </div>
      <h4 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{title}</h4>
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
}: {
  title: string;
  note: string;
  image: string;
}) {
  return (
    <div
      className="overflow-hidden rounded-xl bg-white text-center shadow-sm transition-shadow hover:shadow-md"
      data-testid={`product-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex h-44 items-center justify-center bg-white p-4">
        <img
          src={image}
          alt={title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="px-4 pb-5">
        <h4 className="[font-family:'EB_Garamond',Helvetica] text-lg font-medium text-neutral-900">{title}</h4>
        <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{note}</p>
        <button className="mt-4 w-full rounded-md bg-[#4f6027] py-2 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-colors hover:bg-[#3d4b1e]">
          View Details
        </button>
      </div>
    </div>
  );
}
