import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Carousel } from "@/components/shared/Carousel";
import { greenOlives, blackOlives, packagingOptions } from "@/lib/productData";
import { GradientButton, SolidButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { AnimatedStuffedOlives } from "@/components/shared/AnimatedStuffedOlives";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

export default function ProductsPage() {
  const { t } = useLanguage();
  return (
    <>
      <SEO
        title="Egyptian Olive Products | Green Olives, Black Olives, Pickles & Olive Oil"
        description="Explore Al Baraka’s full range of Egyptian green olives, black olives, stuffed olives, pickled vegetables, and cold-pressed olive oil for export and food service."
        path="/products"
        image="/products/olives_bg_with_light_green_1777237227930.png"
        keywords={["Egyptian olive products", "green olives supplier", "black olives supplier", "stuffed olives", "cold-pressed olive oil"]}
      />
      <SidePageNav leftLabel={t("nav.packaging")} leftHref="/packaging" rightLabel={t("nav.catalog")} rightHref="/catalog" />
      {/* 1. Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `url('/products/olives_bg_with_light_green_1777237227930.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-40 text-center text-[#1f3d2b]">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#1f3d2b]">
            {t("products.eyebrow")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl">
            {t("products.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl [font-family:'Inter',Helvetica] text-base text-[#364153]">
            {t("products.subtitle")}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog">
              <GradientButton testId="button-products-viewall" asLink variant="gradient">
                {t("common.viewAll")}
              </GradientButton>
            </Link>
            <Link href="/export">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#1f3d2b] bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1f3d2b] transition-colors hover:bg-white/10" data-testid="button-products-quote">
                {t("common.exploreExportSolutions")}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Green Olives */}
      <section id="green-olives" className="scroll-mt-24 w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              {t("products.varietyLabel")}
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("products.greenTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("products.subtitle")}
            </p>
            <Link href="/catalog#green-olives">
              <span className="mt-3 inline-flex cursor-pointer items-center gap-1 [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                {t("common.exploreVariety")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          </Reveal>
          <div className="mt-10">
            <Carousel items={greenOlives} priority />
          </div>
        </div>
      </section>

      {/* 3. Black Olives */}
      <section id="black-olives" className="scroll-mt-24 w-full bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              {t("products.varietyLabel")}
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("products.blackTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("products.subtitle")}
            </p>
            <Link href="/catalog#black-olives">
              <span className="mt-3 inline-flex cursor-pointer items-center gap-1 [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                {t("common.exploreVariety")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          </Reveal>
          <div className="mt-10">
            <Carousel items={blackOlives} />
          </div>
        </div>
      </section>

      {/* 4. Stuffed Olives */}
      <section id="stuffed-olives" className="scroll-mt-24 w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              {t("products.specialtiesTitle")}
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("products.stuffedTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("products.subtitle")}
            </p>
            <Link href="/catalog#stuffed-olives">
              <span className="mt-3 inline-flex cursor-pointer items-center gap-1 [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                {t("common.exploreVariety")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          </Reveal>
          <div data-no-reveal="true">
            <AnimatedStuffedOlives />
          </div>
        </div>
      </section>

      {/* 5. Specialties — split background (left #F4F6EE / right #D0D8B6) */}
      <section id="specialties" className="relative w-full scroll-mt-24 overflow-hidden">
        {/* Split background */}
        <div className="absolute inset-0 grid grid-cols-2">
          <div className="bg-[#F4F6EE]" />
          <div className="bg-[#D0D8B6]" />
        </div>
        <div className="relative mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal direction="left" className="aspect-[3914/4096] overflow-hidden">
            <img
              src="/figmaAssets/pickles-1-optimized.png"
              alt="Pickled vegetables from Egypt"
              width={1200}
              height={1256}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </Reveal>
          <Reveal direction="right" className="rounded-2xl p-8 text-[#1f3d2b] sm:p-10">
            <h3 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{t("products.specialtiesTitle")}</h3>
            <p className="mt-4 [font-family:'Inter',Helvetica] text-sm text-[#364153]">
              {t("products.subtitle")}
            </p>
            <Link href="/catalog#specialties">
              <span className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-md border border-white/40 bg-[#1f3d2b] px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-colors hover:bg-white/10">
                  {t("common.viewAll")}
                </span>
              </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Flexible Packaging Options */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal direction="up">
              <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
                {t("products.packagingSolutions")}
              </p>
              <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                {t("products.flexiblePackaging")}
              </h2>
              <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
                {t("packaging.subtitle")}
              </p>
            </Reveal>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {packagingOptions.map((p, index) => (
                <Reveal key={p.title} as="li" direction="up" delay={Math.min(index * 80, 400)} className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white px-4 py-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                  <img
                    src={p.icon}
                    alt={`${t(`packaging.options.${p.id}.title`)} packaging icon`}
                    loading="lazy"
                    decoding="async"
                    className="h-7 w-7 flex-shrink-0"
                  />
                  <span className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-900">{t(`packaging.options.${p.id}.title`)}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal direction="up" delay={180}>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/packaging">
                <SolidButton asLink>{t("common.viewAll")}</SolidButton>
              </Link>
              <Link href="/export">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#1F3D2B] bg-transparent px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B] hover:text-white">
                  {t("common.exploreExportSolutions")}
                </span>
              </Link>
            </div>
            </Reveal>
          </div>
          <Reveal direction="right" className="flex justify-center">
            <video
              src="/Home/productsSection/videoOfOlive.mp4"
              className="max-h-[420px] w-auto object-contain"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Olive packaging video"
            />
          </Reveal>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center text-white">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{t("products.ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("products.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact#contact-form">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]">
                {t("common.requestQuote")}
              </span>
            </Link>
            <Link href="/contact#contact-form">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {t("common.contactUs")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
