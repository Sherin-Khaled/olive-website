import { useState } from "react";
import { Link } from "wouter";
import { ClipboardList, FileSearch, Truck, MapPin, Ship, Tag, Package } from "lucide-react";
import { exportRegions, certifications } from "@/lib/productData";
import { CertCard, Timeline, IconCircle, GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";

type ProcessStep = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="absolute left-6 top-0 h-full w-px bg-[#D0D8B6] md:left-1/2 md:-translate-x-1/2" />

      <div className="space-y-10">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`relative grid grid-cols-[48px_1fr] gap-5 md:grid-cols-[1fr_64px_1fr] md:gap-8 ${
              index % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-3"
            }`}
          >
            <div
              className={`md:row-start-1 ${
                index % 2 === 0 ? "md:text-right" : "md:col-start-3 md:text-left"
              }`}
            >
              <span className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[1.5px] text-[#4F6027]">
                Step {index + 1}
              </span>
              <h3 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-2xl font-medium text-neutral-900">
                {step.title}
              </h3>
              <p className="mt-2 [font-family:'Inter',Helvetica] text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </div>

            <div className="relative z-10 col-start-1 row-start-1 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-md md:col-start-2 md:mx-auto">
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: BRAND_GRADIENT }}
              />
              <div className="relative z-10">{step.icon}</div>
            </div>

            <div className="hidden md:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

const exportProducts = [
  "/figmaAssets/green-olives-1.png",
  "/figmaAssets/black-olives-1.png",
  "/figmaAssets/jalepeno-3.png",
  "/figmaAssets/pickles-1.png",
];

const packagingSolutions = [
  { label: "Glass Jar", sub: "200g – 850g" },
  { label: "Plastic Jar", sub: "200g – 1kg" },
  { label: "Tin Cans", sub: "Various sizes" },
  { label: "Plastic Containers", sub: "5kg – 10kg" },
  { label: "Plastic Barrels", sub: "Up to 160kg" },
];

export default function Export() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <SidePageNav leftLabel="Packaging" leftHref="/packaging" rightLabel="Contact" rightHref="/contact" />
      {/* 1. Hero — left aligned */}
      <section
        className="relative w-full"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.6), rgba(20,40,20,0.6)), url('/figmaAssets/imagewithfallback.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col justify-center px-6 py-20 text-left text-white">
          <h1 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Premium Egyptian Olives
            <br />
            Delivered{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(45deg, #D0D8B6, #F4F6EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Worldwide
            </span>
          </h1>
          <p className="mt-4 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90 sm:text-base">
            From farm to your market — trusted export quality for retailers, distributors, and food service partners worldwide.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <GradientButton testId="button-export-quote">Request Export Quote</GradientButton>
            <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10" data-testid="button-export-start">
              Start Export
            </span>
          </div>
        </div>
      </section>

      {/* 2. Our Export Process — Timeline */}
      {/* 2. Our Export Process — Timeline */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Export Process
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Our Export Process
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              A simple, transparent process from inquiry to global delivery.
            </p>
          </div>

          <div className="mt-14">
            <ProcessTimeline
              steps={[
                {
                  icon: <ClipboardList className="h-5 w-5" />,
                  title: "Inquiry & Requirements",
                  description:
                    "Share product type, quantity, packaging needs, destination country, and required documents.",
                },
                {
                  icon: <FileSearch className="h-5 w-5" />,
                  title: "Quotation & Sampling",
                  description:
                    "We prepare pricing, MOQ details, and product samples when required.",
                },
                {
                  icon: <Package className="h-5 w-5" />,
                  title: "Production & Quality Check",
                  description:
                    "Products are prepared, packed, and inspected according to export standards.",
                },
                {
                  icon: <Truck className="h-5 w-5" />,
                  title: "Documentation & Shipping",
                  description:
                    "Export documents are prepared and the shipment is dispatched through the agreed method.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 3. Products Available for Export — light green section */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Products Available for Export
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              The wide range of our products supports international markets and various consumer preferences.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {exportProducts.map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-xl bg-white">
                <img src={src} alt={`product ${i}`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <GradientButton>Request Export Quote</GradientButton>
          </div>
        </div>
      </section>

      {/* 4. Private Label & Custom Branding */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <IconCircle><Tag className="h-5 w-5" /></IconCircle>
              <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                Private Label & Custom Branding
              </h2>
            </div>
            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              We offer private label services for your brand, including custom packaging, design, and product specifications tailored to your market needs.
            </p>
            <div className="mt-6">
              <GradientButton>Request Private Label</GradientButton>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img src="/figmaAssets/imagewithfallback.png" alt="Private label" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* 5. Packaging Solutions — light green, transparent cards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Packaging Solutions
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              Flexible packaging formats designed for retail, food service, and bulk distribution.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {packagingSolutions.map(p => (
              <div key={p.label} className="rounded-xl bg-transparent p-5 text-center">
                <div className="flex justify-center">
                  <IconCircle><Tag className="h-5 w-5" /></IconCircle>
                </div>
                <div className="mt-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{p.label}</div>
                <div className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-600">{p.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Reach */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Global Reach
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Serving 35+ countries across 4 continents with reliable export service.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exportRegions.map(r => (
              <div key={r.region} className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <IconCircle size="sm"><MapPin className="h-4 w-4" /></IconCircle>
                  <h4 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{r.region}</h4>
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-1 [font-family:'Inter',Helvetica] text-xs text-neutral-600">
                  {r.countries.map(c => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Shipping & Logistics */}
      {/* 7. Shipping & Logistics — Timeline */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Logistics Support
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Shipping & Logistics
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              Flexible shipping coordination designed to support smooth international delivery.
            </p>
          </div>

          <div className="mt-14">
            <ProcessTimeline
              steps={[
                {
                  icon: <Ship className="h-5 w-5" />,
                  title: "Shipping Method Selection",
                  description:
                    "Choose sea freight, air freight, or land transport depending on your destination and timeline.",
                },
                {
                  icon: <ClipboardList className="h-5 w-5" />,
                  title: "Export Documentation",
                  description:
                    "We prepare the required commercial, shipping, and quality documents.",
                },
                {
                  icon: <MapPin className="h-5 w-5" />,
                  title: "Port & Customs Coordination",
                  description:
                    "Shipments are coordinated with logistics partners for smooth clearance and dispatch.",
                },
                {
                  icon: <Truck className="h-5 w-5" />,
                  title: "Delivery Follow-Up",
                  description:
                    "We follow up the shipment until it reaches the agreed destination.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 8. Certifications & Standards */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Certifications & Standards
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Our products meet the highest global standards with certifications that ensure quality and safety.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* 9. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Ready to Start Your Export Journey?</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            Contact our export team to discuss your requirements and receive a personalized quote.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                Request Export Quote
              </span>
            </Link>
            <Link href="/contact">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
                Contact Us
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Get in Touch */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Send us a quote and we'll respond within 24 hours
            </p>
          </div>
          <form
            onSubmit={e => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mx-auto mt-8 max-w-3xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
            data-testid="form-export"
          >
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-wider text-[#4f6027]">Send Your Requirements</p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input required placeholder="Name" className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-name" />
              <input required type="email" placeholder="Email" className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-email" />
              <input placeholder="Company" className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-company" />
              <input placeholder="Country" className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-country" />
            </div>
            <textarea required rows={4} placeholder="Your requirements…" className="mt-4 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-message" />
            <button
              type="submit"
              className="mt-5 w-full rounded-md py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
              style={{ background: BRAND_GRADIENT }}
              data-testid="button-export-submit"
            >
              {submitted ? "Sent — thank you!" : "Send Inquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
