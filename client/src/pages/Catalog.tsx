import { Link } from "wouter";
import { catalogGreen, catalogBlack, catalogPremium, catalogPickled } from "@/lib/productData";
import { MiniProductCard, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";

export default function Catalog() {
  return (
    <>
      <SidePageNav leftLabel="Products" leftHref="/products" rightLabel="Packaging" rightHref="/packaging" />
      {/* 1. Hero — background image at 40% opacity */}
      <section className="relative w-full overflow-hidden bg-white">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/catalog/pattern_png_1777237446894.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center 70%",
            opacity: 0.4,
          }}
        />
        <div className="relative mx-auto w-full max-w-[1248px] px-4 py-40 text-center sm:px-6 lg:px-8">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Product Catalog
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-neutral-900 sm:text-5xl">
            All Products
          </h1>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
            Browse our complete range of premium Egyptian olives and pickled vegetables, available in various sizes and packaging formats.
          </p>
        </div>
      </section>

      {/* 2. Green Olives */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">Green Olives</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Premium green olives in whole, pitted, sliced, and stuffed varieties
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalogGreen.map(p => (
              <MiniProductCard key={p.id} title={p.title} note={p.note} image={p.image} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Black Olives — light green section, transparent cards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">Black Olives</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Rich, naturally cured black olives in whole, pitted, and sliced formats
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalogBlack.map(p => (
              <MiniProductCard key={p.id} title={p.title} note={p.note} image={p.image} transparent />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Premium Olives */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">Premium Olives</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              A selection of high-quality, specialty olives, including Kalamata and natural varieties, prepared to meet premium market standards.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {catalogPremium.map(p => (
              <MiniProductCard key={p.id} title={p.title} note={p.note} image={p.image} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pickled Vegetables — light green section, transparent cards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">Pickled Vegetables</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Authentic Egyptian pickled vegetables prepared with traditional recipes
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {catalogPickled.map(p => (
              <MiniProductCard key={p.id} title={p.title} note={p.note} image={p.image} transparent />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Need Custom or Bulk Orders?</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            Contact our team for personalized quotes and specifications.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]" data-testid="button-catalog-quote">
                Request Quote
              </span>
            </Link>
            <Link href="/contact">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white" data-testid="button-catalog-contact">
                Contact Sales Team
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
