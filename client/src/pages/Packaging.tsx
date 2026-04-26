import { Link } from "wouter";
import { cansSizes, jarSizes, pouchSizes } from "@/lib/productData";
import { SizeCard, GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";

const galleryImages = [
  "/figmaAssets/container.svg",
  "/figmaAssets/container-1.svg",
  "/figmaAssets/container-2.svg",
  "/figmaAssets/container-3.svg",
  "/figmaAssets/container-4.svg",
  "/figmaAssets/imagewithfallback.png",
];

export default function Packaging() {
  return (
    <>
      <SidePageNav leftLabel="Catalog" leftHref="/catalog" rightLabel="Export" rightHref="/export" />
      {/* 1. Hero */}
      <section
        className="relative w-full bg-[#F4F6EE]"
        style={{
          backgroundImage: `linear-gradient(rgba(244,246,238,0.85), rgba(244,246,238,0.85)), url('/figmaAssets/imagewithfallback.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[300px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-16 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Packaging Solutions
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-neutral-900 sm:text-5xl">
            Flexible packaging for every market need
          </h1>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
            Our packaging solutions are designed to meet retail, food service, and bulk export requirements.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <GradientButton testId="button-browse-packaging">Browse Packaging Types</GradientButton>
            <Link href="/export">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#4f6027] bg-white/60 px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]" data-testid="button-packaging-quote">
                Request Export Quote
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Image Gallery */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-lg bg-neutral-100">
              <div className="flex h-full w-full items-center justify-center p-6">
                <img src={src} alt={`Packaging ${i + 1}`} className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CANS — light green section, transparent cards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              CANS
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              Suitable for sterilized black olives and selected green olive products, providing long shelf life and reliable packaging for export.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {cansSizes.map(c => (
              <SizeCard key={c.label} label={c.label} sub={c.sub} transparent />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Glass & Plastic Jars */}
      {/* 4. Glass & Plastic Jars */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Glass & Plastic Jars
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Starting from 450g drained weight, ideal for retail markets and consumer packaging.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {jarSizes.map(j => (
              <SizeCard
                key={j.label}
                label={j.label}
                sub={j.sub}
                image={j.image}
                transparent
              />
            ))}
          </div>
        </div>
      </section>
      {/* 5. Flexible Pouches / Dry Pack — light green, transparent cards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Flexible Pouches / Dry Pack
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              Lightweight and practical packaging options designed for convenient handling and distribution.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {pouchSizes.map(p => (
              <SizeCard key={p.label} label={p.label} sub={p.sub} transparent />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Need custom packaging solutions?</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            We provide flexible packaging formats with private labeling and export-ready standards.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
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
    </>
  );
}
