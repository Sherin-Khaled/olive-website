import { Link } from "wouter";
import { ShieldCheck, Award, Microscope, ClipboardCheck, Leaf, Factory, BadgeCheck, FlaskConical } from "lucide-react";
import { certifications } from "@/lib/productData";
import { CertCard, IconCircle, GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";

const standards = [
  { icon: <ShieldCheck className="h-5 w-5" />, title: "Food Safety First", body: "Strict HACCP-based controls applied across every stage of production, from raw harvest intake to finished export pallet." },
  { icon: <Leaf className="h-5 w-5" />, title: "Natural Sourcing", body: "Olives sourced exclusively from trusted Egyptian groves with traceable origin and sustainable farming practices." },
  { icon: <FlaskConical className="h-5 w-5" />, title: "Lab-Verified Quality", body: "Every batch is laboratory tested for moisture, salinity, acidity, and microbial safety before release." },
  { icon: <BadgeCheck className="h-5 w-5" />, title: "Export-Grade Packaging", body: "Tamper-evident, food-safe packaging engineered to preserve flavor and integrity over long shipping routes." },
];

const inspectionSteps = [
  { icon: <Leaf className="h-5 w-5" />, title: "Raw Material Inspection", body: "Olives are sorted, calibrated, and visually inspected on arrival. Anything outside spec is removed before processing." },
  { icon: <Factory className="h-5 w-5" />, title: "In-Line Process Control", body: "Brine concentration, pH and temperature are continuously monitored across fermentation and pasteurization." },
  { icon: <Microscope className="h-5 w-5" />, title: "Laboratory Testing", body: "Independent lab analysis covers physical, chemical and microbiological parameters for every production lot." },
  { icon: <ClipboardCheck className="h-5 w-5" />, title: "Final Audit & Release", body: "QA performs a documented final audit. Only batches passing all checks receive an export release certificate." },
];

export default function Quality() {
  return (
    <>
      <SidePageNav leftLabel="About" leftHref="/about" rightLabel="Gallery" rightHref="/gallery" />

      {/* 1. Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.3), rgba(20,40,20,0.3)), url('/quality/olivesbg_1777461771257.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-20 text-center text-white">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[3px] text-[#D0D8B6]">
            Quality You Can Trust
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Uncompromising Quality, From Grove to Global Shelves
          </h1>
          <p className="mx-auto mt-4 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85 sm:text-base">
            We follow international food-safety standards and rigorous in-house inspection protocols so every jar, can and pouch we ship meets export-grade quality.
          </p>
        </div>
      </section>

      {/* 2. Quality Standards */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Our Standards
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Quality Standards
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Built into every step — from harvest to delivery.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map(s => (
              <div
                key={s.title}
                className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                data-testid={`standard-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <IconCircle>{s.icon}</IconCircle>
                <h3 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
                  {s.title}
                </h3>
                <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Certifications & Compliance */}
      <section className="w-full bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Compliance
            </p>

            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Certifications & Compliance
            </h2>

            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Internationally recognized standards backing every product we ship.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-[960px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map(c => (
              <CertCard
                key={c.code}
                code={c.code}
                desc={c.desc}
                logo={c.logo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Production & Inspection Process */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              The Process
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Production & Inspection Process
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Four documented checkpoints ensure consistent, export-grade quality on every lot.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {inspectionSteps.map((step, i) => (
              <div
                key={step.title}
                className="relative flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                data-testid={`process-step-${i + 1}`}
              >
                <div
                  className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full [font-family:'Inter',Helvetica] text-sm font-semibold text-white"
                  style={{ background: BRAND_GRADIENT }}
                >
                  {i + 1}
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-[#4f6027]">{step.icon}</div>
                  <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <Award className="mx-auto h-10 w-10 text-white/90" />
          <h2 className="mt-4 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">
            Quality That Travels The World
          </h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            Talk to our export team about specifications, certificates of analysis, and private-label quality programs.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" data-testid="link-quality-contact">
              <span className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027] transition-transform hover:scale-[1.02]">
                Talk to Our Quality Team
              </span>
            </Link>
            <Link href="/export" data-testid="link-quality-export">
              <span className="inline-flex items-center justify-center rounded-md border border-white/70 px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Explore Export Process
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
