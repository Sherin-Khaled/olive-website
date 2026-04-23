import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Carousel } from "@/components/shared/Carousel";
import { greenOlives, blackOlives, packagingOptions } from "@/lib/productData";
import { CTABand } from "@/components/shared/CTABand";

const heroProducts = [
  "/figmaAssets/imagewithfallback.png",
  "/figmaAssets/black-olives-1-1.png",
  "/figmaAssets/jalepeno-1.png",
  "/figmaAssets/jalepeno-3.png",
  "/figmaAssets/imagewithfallback.png",
];

const stuffedRow = [
  { color: "bg-rose-100", img: "/figmaAssets/jalepeno-1.png" },
  { color: "bg-orange-100", img: "/figmaAssets/jalepeno-2-1.png" },
  { color: "bg-emerald-100", img: "/figmaAssets/jalepeno-3.png" },
  { color: "bg-yellow-100", img: "/figmaAssets/jalepeno-4.png" },
  { color: "bg-pink-100", img: "/figmaAssets/jalepeno-1.png" },
];

export default function ProductsPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="w-full bg-white px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px] text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Our Products
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight text-neutral-900 sm:text-5xl">
            Premium Egyptian Olives
          </h1>
          <p className="mx-auto mt-4 max-w-3xl [font-family:'Inter',Helvetica] text-base text-neutral-600">
            From whole green to stuffed varieties, pickled vegetables, and premium olive oil — explore our full range of authentic Mediterranean flavors
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog">
              <button className="rounded-md bg-[#4f6027] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-transform hover:scale-[1.02]" data-testid="button-products-viewall">
                View All Products
              </button>
            </Link>
            <Link href="/export">
              <button className="rounded-md border border-[#4f6027] bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027] transition-colors hover:bg-[#e9efd6]" data-testid="button-products-quote">
                Request Quote
              </button>
            </Link>
          </div>
          {/* Product image row */}
          <div className="mx-auto mt-10 flex max-w-4xl items-end justify-center gap-3 overflow-hidden">
            {heroProducts.map((src, i) => (
              <div key={i} className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-full bg-[#f5f1e8] sm:h-32 sm:w-32">
                <img src={src} alt={`product ${i}`} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Green Olives */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Product Variety
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Green Olives
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Available whole, sliced, pitted, and stuffed — prepared for retail and export markets.
            </p>
            <Link href="/catalog">
              <span className="mt-3 inline-flex cursor-pointer items-center gap-1 [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                Explore this variety <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          </div>
          <div className="mt-10">
            <Carousel items={greenOlives} />
          </div>
          <p className="mt-6 text-center [font-family:'Inter',Helvetica] text-xs text-neutral-500">
            Drag or swipe to explore varieties
          </p>
        </div>
      </section>

      {/* 3. Black Olives */}
      <section className="w-full bg-[#f5f1e8] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Product Variety
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Black Olives
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              High-quality black olives processed under controlled conditions to ensure consistent taste, color, and quality for local and international markets.
            </p>
            <Link href="/catalog">
              <span className="mt-3 inline-flex cursor-pointer items-center gap-1 [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                Explore this variety <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          </div>
          <div className="mt-10">
            <Carousel items={blackOlives} />
          </div>
        </div>
      </section>

      {/* 4. Stuffed Olives */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Premium Selection
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Stuffed Olives
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Our premium stuffed olives are carefully selected and filled with high-quality ingredients to deliver rich flavor and consistent quality. Designed for retail, food service, and export markets.
            </p>
          </div>
          <div className="mx-auto mt-12 flex max-w-4xl items-center justify-center gap-4 overflow-x-auto pb-2 sm:gap-8">
            {stuffedRow.map((s, i) => (
              <div key={i} className={`flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-full ${s.color} transition-transform hover:scale-110`}>
                <img src={s.img} alt={`stuffed ${i}`} className="h-20 w-20 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Specialties */}
      <section className="w-full bg-[#d0d8b6] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img src="/figmaAssets/pickles-1.png" alt="Specialty pickles" className="h-full w-full object-cover" />
          </div>
          <div className="rounded-2xl bg-[#1f3d2b] p-8 text-white sm:p-10">
            <h3 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Specialties</h3>
            <p className="mt-4 [font-family:'Inter',Helvetica] text-sm text-white/85">
              We offer a diverse range of pickled products, prepared using traditional methods and carefully selected ingredients to ensure quality, flavor, and consistency across every product.
            </p>
            <Link href="/catalog">
              <button className="mt-6 rounded-md border border-white/40 bg-transparent px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-colors hover:bg-white/10">
                View Full Range
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Flexible Packaging Options */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              Packaging Solutions
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Flexible Packaging Options
            </h2>
            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Our products are packed in glass jars, plastic containers, cans, and bulk barrels, with private label options tailored to your market needs.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {packagingOptions.map(p => (
                <li key={p.title} className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white px-4 py-3 shadow-sm">
                  <img src={p.icon} alt="" className="h-7 w-7 flex-shrink-0" />
                  <span className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-900">{p.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/packaging">
                <button className="rounded-md bg-[#4f6027] px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
                  View All Packaging
                </button>
              </Link>
              <Link href="/export">
                <button className="rounded-md border border-[#4f6027] bg-transparent px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                  Request Export Quote
                </button>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <img src="/figmaAssets/imagewithfallback.png" alt="Olive jar" className="max-h-[420px] w-auto object-contain" />
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <CTABand />
    </>
  );
}
