import { useState } from "react";
import { Link } from "wouter";
import { ClipboardList, FileSearch, Truck, MapPin, Ship, Tag } from "lucide-react";
import { exportRegions, certifications } from "@/lib/productData";
import { CertCard, StepCard } from "@/components/shared/Bits";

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
      {/* 1. Hero */}
      <section
        className="relative w-full"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.6), rgba(20,40,20,0.6)), url('/figmaAssets/imagewithfallback.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[360px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-20 text-center text-white">
          <h1 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl">
            Premium Egyptian Olives
            <br />
            Delivered Worldwide
          </h1>
          <p className="mx-auto mt-4 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85">
            From farm to your market — trusted export quality for retailers, distributors, and food service partners worldwide.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button className="rounded-md bg-[#4f6027] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white" data-testid="button-export-quote">
              Request Export Quote
            </button>
            <button className="rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white" data-testid="button-export-start">
              Start Export
            </button>
          </div>
        </div>
      </section>

      {/* 2. Our Export Process */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Our Export Process
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Orders, containers, and Bilkadi — from cradle to delivery
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: <ClipboardList className="h-5 w-5" />, title: "Inquiry & Requirements", description: "Quotation, pricing & MOQ inquiry" },
              { icon: <FileSearch className="h-5 w-5" />, title: "Sample & Approval", description: "Product samples & approval" },
              { icon: <Truck className="h-5 w-5" />, title: "Production & Shipping", description: "Production, packaging & dispatch" },
            ].map(s => (
              <StepCard key={s.title} icon={s.icon} title={s.title} description={s.description} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Products Available for Export */}
      <section className="w-full bg-[#d0d8b6] px-4 py-16 sm:px-6 lg:px-8">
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
            <button className="rounded-md bg-[#1f3d2b] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
              Request Export Quote
            </button>
          </div>
        </div>
      </section>

      {/* 4. Private Label & Custom Branding */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Tag className="h-5 w-5 text-[#4f6027]" />
              <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                Private Label & Custom Branding
              </h2>
            </div>
            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              We offer private label services for your brand, including custom packaging, design, and product specifications tailored to your market needs.
            </p>
            <button className="mt-6 rounded-md bg-[#1f3d2b] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
              Request Private Label
            </button>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img src="/figmaAssets/imagewithfallback.png" alt="Private label" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* 5. Packaging Solutions */}
      <section className="w-full bg-[#f5f1e8] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Packaging Solutions
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Flexible packaging formats designed for retail, food service, and bulk distribution.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {packagingSolutions.map(p => (
              <div key={p.label} className="rounded-xl border border-neutral-200 bg-white p-5 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#e9efd6]">
                  <Tag className="h-5 w-5 text-[#4f6027]" />
                </div>
                <div className="[font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{p.label}</div>
                <div className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{p.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Reach */}
      <section className="w-full bg-[#f5f1e8] px-4 py-16 sm:px-6 lg:px-8">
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
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#4f6027]" />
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
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Ship className="h-5 w-5 text-[#4f6027]" />
              <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                Shipping & Logistics
              </h2>
            </div>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Comprehensive logistics support for seamless international delivery.
            </p>
            <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-[#4f6027]" />
                <h4 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">5 Flexible Shipping Options</h4>
              </div>
              <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
                Sea freight, air freight, and land transport solutions tailored to your timeline and budget requirements.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img src="/figmaAssets/imagewithfallback.png" alt="Shipping" className="h-full w-full object-cover" />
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
              <CertCard key={c.code} code={c.code} desc={c.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="w-full bg-[#4f6027] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Ready to Start Your Export Journey?</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85">
            Contact our export team to discuss your requirements and receive a personalized quote.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact">
              <button className="rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                Request Export Quote
              </button>
            </Link>
            <Link href="/contact">
              <button className="rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
                Contact Us
              </button>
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
            <button type="submit" className="mt-5 w-full rounded-md bg-[#4f6027] py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white" data-testid="button-export-submit">
              {submitted ? "Sent — thank you!" : "Send Inquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
