import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Carousel } from "@/components/shared/Carousel";
import { greenOlives, blackOlives, packagingOptions } from "@/lib/productData";
import { GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { AnimatedStuffedOlives } from "@/components/shared/AnimatedStuffedOlives";
import { SidePageNav } from "@/components/shared/SidePageNav";

export default function ProductsPage() {
  return (
    <>
      <SidePageNav leftLabel="Packaging" leftHref="/packaging" rightLabel="Catalog" rightHref="/catalog" />
      {/* 1. Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.55), rgba(20,40,20,0.55)), url('/figmaAssets/imagewithfallback.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-20 text-center text-white">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#d0d8b6]">
            Our Products
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl">
            Premium Egyptian Olives
          </h1>
          <p className="mx-auto mt-4 max-w-3xl [font-family:'Inter',Helvetica] text-base text-white/85">
            From whole green to stuffed varieties, pickled vegetables, and premium olive oil — explore our full range of authentic Mediterranean flavors
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog">
              <GradientButton testId="button-products-viewall" asLink>
                View All Products
              </GradientButton>
            </Link>
            <Link href="/export">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10" data-testid="button-products-quote">
                Request Quote
              </span>
            </Link>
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
        </div>
      </section>

      {/* 3. Black Olives */}
      <section className="w-full bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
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
          <AnimatedStuffedOlives />
        </div>
      </section>

      {/* 5. Specialties — split background (left #F4F6EE / right #D0D8B6) */}
      <section className="relative w-full overflow-hidden">
        {/* Split background */}
        <div className="absolute inset-0 grid grid-cols-2">
          <div className="bg-[#F4F6EE]" />
          <div className="bg-[#D0D8B6]" />
        </div>
        <div className="relative mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-2xl shadow-md">
            <img src="/figmaAssets/pickles-1.png" alt="Specialty pickles" className="h-full w-full object-cover" />
          </div>
          <div className="rounded-2xl bg-[#1f3d2b] p-8 text-white shadow-lg sm:p-10">
            <h3 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Specialties</h3>
            <p className="mt-4 [font-family:'Inter',Helvetica] text-sm text-white/85">
              We offer a diverse range of pickled products, prepared using traditional methods and carefully selected ingredients to ensure quality, flavor, and consistency across every product.
            </p>
            <Link href="/catalog">
              <span className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-md border border-white/40 bg-transparent px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-colors hover:bg-white/10">
                View Full Range
              </span>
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
                <GradientButton asLink>View All Packaging</GradientButton>
              </Link>
              <Link href="/export">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#4f6027] bg-transparent px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                  Request Export Quote
                </span>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <img src="/figmaAssets/imagewithfallback.png" alt="Olive jar" className="max-h-[420px] w-auto object-contain" />
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Ready to Place Your Order?</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            Our team is ready to assist with bulk orders, custom packaging, and export logistics.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                Request Quote
              </span>
            </Link>
            <Link href="/contact">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
                Contact Sales
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
