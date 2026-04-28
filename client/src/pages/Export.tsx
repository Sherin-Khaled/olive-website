import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle, ClipboardList, DollarSign, FileText, MapPin, Palette, Ship, Tag, Truck } from "lucide-react";
import { exportRegions, certifications } from "@/lib/productData";
import { CertCard, Timeline, IconCircle, GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { ProcessTimeline } from "@/components/shared/ScrollProcessTimeline";





const exportProducts = [
  {
    name: "Green Olives",
    variants: "Whole • Pitted • Sliced",
    src: "/catalog/filled_olive2_1777237446893.png",
  },
  {
    name: "Black Olives",
    variants: "Whole • Pitted • Sliced",
    src: "/catalog/black_olive_alone_1777283045769.png",
  },
  {
    name: "Stuffed Olives",
    variants: "Pepper • Lemon • Garlic",
    src: "/catalog/stuffed_olive3_1777237734455.png",
  },
  {
    name: "Pickles",
    variants: "Mixed • Cucumber • Turnip",
    src: "/catalog/Mixed_pickled_boliv_1777283183451.png",
  },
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
          backgroundImage: `linear-gradient(rgba(20,40,20,0.6), rgba(20,40,20,0.6)), url('/export/truck2_1777403338213.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col justify-center px-6 py-32 text-left text-white">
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

      {/* 2. Our Export Process — Scroll Timeline */}
      <section className="w-full bg-white py-16">
        {/* 🔹 Header (centered + constrained) */}
        <div className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 lg:px-8 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Export Process
          </p>
          <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            From Product Inquiry to Export Approval
          </h2>

          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            We guide buyers through product selection, commercial quotation, packaging confirmation, and export preparation with clear communication at every stage.
          </p>
        </div>

        {/* 🔹 Timeline (FULL WIDTH — no container) */}
        <div className="mt-14">
          <ProcessTimeline
            steps={[
              {
                eyebrow: "STEP 1",
                icon: <ClipboardList className="h-5 w-5" />, // ✔ requirements / form
                title: "Product & Market Requirements",
                description:
                  "We collect the full request details: olive variety, preparation style, drained weight, packaging format, target market, annual volume, and required certifications.",
                imageSrc: "/export/angele-kamp-Frs2rFxGjec-unsplash_1777290634084.jpg",
              },
              {
                eyebrow: "STEP 2",
                icon: <DollarSign className="h-5 w-5" />, // ✔ pricing / quotation
                title: "Commercial Offer & Sample Review",
                description:
                  "We prepare a detailed quotation covering MOQ, sizes, packing options, lead time, and shipment terms. Samples can be arranged before final approval.",
                imageSrc: "/export/black_olive_from_tree_1777371232797.png",
              },
              {
                eyebrow: "STEP 3",
                icon: <Palette className="h-5 w-5" />, // ✔ packaging / labeling / design
                title: "Packing Confirmation",
                description:
                  "We align on carton configuration, label requirements, private-label artwork, drained weight, barcode needs, and pallet preparation.",
                imageSrc: "/export/IMG_1244_1777373380292.jpg",
              },
              {
                eyebrow: "STEP 4",
                icon: <CheckCircle className="h-5 w-5" />, // ✔ approval / ready
                title: "Export Readiness & Dispatch",
                description:
                  "We confirm product specifications, packaging condition, document readiness, and logistics handover before dispatch.",
                imageSrc: "/export/packaging_jars_1777372823568.png",
              },
            ]}
          />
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
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
            {exportProducts.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">

                {/* 🔹 Fixed Image Frame */}
                <div className="flex h-[160px] w-[160px] items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110"
                  />
                </div>

                {/* 🔹 Title */}
                <h3 className="mt-4 w-full text-center [font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">
                  {item.name}
                </h3>

                {/* 🔹 Variants */}
                <p className="mt-1 w-full text-center [font-family:'Inter',Helvetica] text-xs text-neutral-600">
                  {item.variants}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <GradientButton>Request Export Quote</GradientButton>
          </div>
        </div>
      </section>

      {/* 4. Private Label & Custom Branding */}
      <section className="relative w-full overflow-hidden bg-white py-32 z-20">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <IconCircle>
                <Tag className="h-5 w-5" />
              </IconCircle>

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
        </div>

        {/* Decorative motion video */}
        <div className="pointer-events-none absolute right-0 z-30 top-1/2 hidden w-[240px] md:w-[280px] xl:w-[320px] -translate-y-1/2 hidden lg:block ">
          <video
            className="h-auto w-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            <source
              src="/export/Comp_1_1777390243900.mp4"
              type="video/mp4"
            />
          </video>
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
      <section className="w-full bg-white py-16">
        {/* 🔹 Header (centered + constrained) */}
        <div className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 lg:px-8 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Shipping Process
          </p>

          <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            Shipment Planning & Export Logistics
          </h2>

          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            We support export shipments with practical coordination across freight planning, documentation, loading, and post-dispatch communication.
          </p>
        </div>

        {/* 🔹 Timeline (FULL WIDTH — no container) */}
        <div className="mt-14">
          <ProcessTimeline
            steps={[
              {
                eyebrow: "STEP 1",
                icon: <Ship className="h-5 w-5" />,
                title: "Freight Planning",
                description:
                  "We define the most suitable shipping method based on destination, volume, delivery timeline, and agreed trade terms, ensuring efficient routing and cost alignment.",
                imageSrc: "/export/shipping_1777381084016.jpg",
              },
              {
                eyebrow: "STEP 2",
                icon: <FileText className="h-5 w-5" />,
                title: "Documentation & Preparation",
                description:
                  "All export documents are prepared, including invoice, packing list, certificate of origin, and compliance files, while products are organized for secure loading.",
                imageSrc: "/export/olives_1777381084016.jpg",
              },
              {
                eyebrow: "STEP 3",
                icon: <Truck className="h-5 w-5" />,
                title: "Shipment & Delivery",
                description:
                  "The shipment is dispatched and tracked with continuous coordination until it reaches the destination or receiving partner.",
                imageSrc: "/export/truck_1777381986838.jpg",
              },
            ]}
          />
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
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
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
