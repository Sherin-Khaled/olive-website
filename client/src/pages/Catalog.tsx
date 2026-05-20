import { type CSSProperties } from "react";
import { Link } from "wouter";
import { catalogGreen, catalogBlack, catalogPremium, catalogPickled } from "@/lib/productData";
import { MiniProductCard, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { SectionMotion } from "@/components/shared/SectionMotion";

const motionDelay = (delay: number): CSSProperties =>
  ({ "--motion-delay": `${delay}ms` } as CSSProperties);

const itemMotionDelay = (index: number): CSSProperties =>
  motionDelay(Math.min(140 + index * 110, 700));

export default function Catalog() {
  const { t } = useLanguage();
  return (
    <>
      <SEO
        title="Product Catalog | Al Baraka Egyptian Olives & Pickled Vegetables"
        description="Browse Al Baraka’s product catalog including green olives, black olives, Kalamata olives, natural black olives, pickled vegetables, and olive oil."
        path="/catalog"
        image="/catalog/Kalamata_Olives_1777283183448.png"
        keywords={["Egyptian olive catalog", "Kalamata olives", "natural black olives", "pickled vegetables supplier", "cold-pressed olive oil"]}
      />
      <SidePageNav leftLabel={t("nav.products")} leftHref="/products" rightLabel={t("nav.packaging")} rightHref="/packaging" />
      {/* 1. Hero — background image at 40% opacity */}
      <SectionMotion as="section" className="relative w-full overflow-hidden bg-white">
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
        <div data-motion-child="up" style={motionDelay(0)} className="relative mx-auto w-full max-w-[1248px] px-4 py-40 text-center sm:px-6 lg:px-8">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            {t("catalog.eyebrow")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-neutral-900 sm:text-5xl">
            {t("catalog.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
            {t("catalog.subtitle")}
          </p>
        </div>
      </SectionMotion>

      {/* 2. Green Olives */}
      <SectionMotion as="section" id="green-olives" className="scroll-mt-24 w-full bg-white px-4 py-16 sm:px-6 lg:px-8" debugLabel="catalog-green-olives">
        <div className="mx-auto w-full max-w-[1248px]">
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">{t("products.greenTitle")}</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("products.subtitle")}
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalogGreen.map((p, index) => (
              <div key={p.id} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <MiniProductCard id={p.id} title={t(`productsItems.${p.id}.title`)} note={t(`productsItems.${p.id}.description`)} image={p.image} />
              </div>
            ))}
          </div>
        </div>
      </SectionMotion>

      {/* 3. Black Olives — light green section, transparent cards */}
      <SectionMotion as="section" id="black-olives" className="scroll-mt-24 w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8" debugLabel="catalog-black-olives">
        <div className="mx-auto w-full max-w-[1248px]">
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">{t("products.blackTitle")}</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("products.subtitle")}
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalogBlack.map((p, index) => (
              <div key={p.id} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <MiniProductCard id={p.id} title={t(`productsItems.${p.id}.title`)} note={t(`productsItems.${p.id}.description`)} image={p.image} transparent />
              </div>
            ))}
          </div>
        </div>
      </SectionMotion>

      {/* 4. Premium Olives */}
      <SectionMotion as="section" id="specialties" className="scroll-mt-24 w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <span id="stuffed-olives" className="block scroll-mt-24" aria-hidden="true" />
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">{t("products.specialtiesTitle")}</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("products.subtitle")}
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catalogPremium.map((p, index) => (
              <div key={p.id} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <MiniProductCard id={p.id} title={t(`productsItems.${p.id}.title`)} note={t(`productsItems.${p.id}.description`)} image={p.image} balanced />
              </div>
            ))}
          </div>
        </div>
      </SectionMotion>

      {/* 5. Pickled Vegetables — light green section, transparent cards */}
      <SectionMotion as="section" id="pickled-vegetables" className="scroll-mt-24 w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">{t("productsItems.pickled-veg.title")}</h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("productsItems.pickled-veg.description")}
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {catalogPickled.map((p, index) => (
              <div key={p.id} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <MiniProductCard id={p.id} title={t(`productsItems.${p.id}.title`)} note={t(`productsItems.${p.id}.description`)} image={p.image} transparent />
              </div>
            ))}
          </div>
        </div>
      </SectionMotion>

      {/* 6. CTA */}
      <SectionMotion as="section" className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <div data-motion-child="up" style={motionDelay(0)}>
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{t("export.title")}</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("export.subtitle")}
          </p>
          </div>
          <div data-motion-child="up" style={motionDelay(180)} className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]" data-testid="button-catalog-quote">
                {t("common.requestExportQuote")}
              </span>
            </Link>
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10" data-testid="button-catalog-contact">
                {t("common.contactSales") || t("common.contactUs")}
              </span>
            </Link>
          </div>
        </div>
      </SectionMotion>
    </>
  );
}
