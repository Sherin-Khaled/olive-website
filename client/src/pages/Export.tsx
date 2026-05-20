import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle, ClipboardList, DollarSign, FileText, MapPin, Palette, Ship, Tag, Truck } from "lucide-react";
import { exportRegions, certifications } from "@/lib/productData";
import { CertCard, Timeline, IconCircle, GradientButton, SolidButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ProcessTimeline } from "@/components/shared/ScrollProcessTimeline";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";





const exportProducts = [
  {
    id: "green",
    src: "/catalog/filled_olive2_1777237446893.png",
  },
  {
    id: "black",
    src: "/catalog/black_olive_alone_1777283045769.png",
  },
  {
    id: "stuffed",
    src: "/catalog/stuffed_olive3_1777237734455.png",
  },
  {
    id: "pickles",
    src: "/catalog/Mixed_pickled_boliv_1777283183451.png",
  },
];

const packagingSolutions = [
  { id: "glassJar" },
  { id: "plasticJar" },
  { id: "tinCans" },
  { id: "plasticContainers" },
  { id: "plasticBarrels" },
];

export default function Export() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title="Olive Exporter from Egypt | Al Baraka Export Solutions"
        description="Al Baraka exports Egyptian olives, olive oil, and pickled vegetables to international markets with flexible packaging, private-label options, and reliable logistics."
        path="/export"
        image="/export/truck2_1777403338213.jpg"
        keywords={["olive exporter from Egypt", "Egyptian olive exporter", "private label olives", "bulk olives supplier", "export logistics"]}
      />
      <SidePageNav leftLabel={t("nav.packaging")} leftHref="/packaging" rightLabel={t("nav.contact")} rightHref="/contact" />
      {/* 1. Hero — left aligned */}
      <section
        className="relative w-full"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.6), rgba(20,40,20,0.6)), url('/export/truck2_1777403338213.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal direction="up" className="mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col justify-center px-6 py-40 text-left text-white">
          <h1 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            {t("export.title")}
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(45deg, #D0D8B6, #F4F6EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t("export.marketsTitle")}
            </span>
          </h1>
          <p className="mt-4 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90 sm:text-base">
            {t("export.subtitle")}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#export-form">
              <GradientButton testId="button-export-quote" asLink variant="gradient">{t("common.requestExportQuote")}</GradientButton>
            </a>
            <a href="#export-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10" data-testid="button-export-start">
                {t("common.requestQuote")}
              </span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* 2. Our Export Process — Scroll Timeline */}
      <section className="w-full bg-white py-16">
        {/* 🔹 Header (centered + constrained) */}
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 lg:px-8 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            {t("export.eyebrow")}
          </p>
          <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            {t("export.processTitle")}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            {t("export.subtitle")}
          </p>
        </Reveal>

        {/* 🔹 Timeline (FULL WIDTH — no container) */}
        <div className="mt-14">
          <ProcessTimeline
            steps={[
              {
                eyebrow: t("common.step") + " 1",
                icon: <ClipboardList className="h-5 w-5" />,
                title: t("export.steps.1.title"),
                description: t("export.steps.1.desc"),
                imageSrc: "/export/angele-kamp-Frs2rFxGjec-unsplash_1777290634084.jpg",
              },
              {
                eyebrow: t("common.step") + " 2",
                icon: <DollarSign className="h-5 w-5" />,
                title: t("export.steps.2.title"),
                description: t("export.steps.2.desc"),
                imageSrc: "/export/black_olive_from_tree_1777371232797.png",
              },
              {
                eyebrow: t("common.step") + " 3",
                icon: <Palette className="h-5 w-5" />,
                title: t("export.steps.3.title"),
                description: t("export.steps.3.desc"),
                imageSrc: "/export/IMG_1244_1777373380292.jpg",
              },
              {
                eyebrow: t("common.step") + " 4",
                icon: <CheckCircle className="h-5 w-5" />,
                title: t("export.steps.4.title"),
                description: t("export.steps.4.desc"),
                imageSrc: "/export/packaging_jars_1777372823568.png",
              },
            ]}
          />
        </div>
      </section>

      {/* 3. Products Available for Export — light green section */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("export.title")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("export.subtitle")}
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
            {exportProducts.map((item, i) => (
              <Reveal key={item.id} direction="up" delay={Math.min(i * 80, 400)} className="h-full">
                <div className="flex h-full flex-col items-center rounded-xl p-4 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">

                {/* 🔹 Fixed Image Frame */}
                <div className="flex h-[160px] w-[160px] items-center justify-center">
                  <img
                    src={item.src}
                    alt={t(`export.products.${item.id}.name`)}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-110"
                  />
                </div>

                {/* 🔹 Title */}
                <h3 className="mt-4 w-full text-center [font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">
                  {t(`export.products.${item.id}.name`)}
                </h3>

                {/* 🔹 Variants */}
                <p className="mt-1 w-full text-center [font-family:'Inter',Helvetica] text-xs text-neutral-600">
                  {t(`export.products.${item.id}.variants`)}
                </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal direction="up" delay={180} className="mt-8 text-center">
            <a href="#export-form">
              <SolidButton asLink>{t("common.requestExportQuote")}</SolidButton>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 4. Private Label & Custom Branding */}
      <section className="relative w-full overflow-hidden bg-white py-32 z-20">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal direction="left">
            <div className="mb-3 flex items-center gap-3">
              <IconCircle>
                <Tag className="h-5 w-5" />
              </IconCircle>

              <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                {t("export.privateLabelTitle")}
              </h2>
            </div>

            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("export.privateLabelBody")}
            </p>

            <div className="mt-6">
              <a href="#export-form">
                <SolidButton asLink>{t("export.requestPrivateLabel")}</SolidButton>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Decorative motion video */}
        <div className="pointer-events-none absolute right-0 top-1/2 z-30 hidden w-[240px] -translate-y-1/2 md:w-[280px] lg:block xl:w-[320px]">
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
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("packaging.title")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("packaging.subtitle")}
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {packagingSolutions.map((p, index) => (
              <Reveal key={p.id} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <div className="h-full rounded-xl bg-transparent p-5 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="flex justify-center">
                  <IconCircle><Tag className="h-5 w-5" /></IconCircle>
                </div>
                <div className="mt-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{t(`export.packaging.${p.id}.label`)}</div>
                <div className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-600">{t(`export.packaging.${p.id}.sub`)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Reach */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("export.marketsTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("export.subtitle")}
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exportRegions.map((r, index) => (
              <Reveal key={r.region} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <div className="h-full rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <IconCircle size="sm"><MapPin className="h-4 w-4" /></IconCircle>
                  <h4 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{t(`export.regions.${r.id}.region`)}</h4>
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-1 [font-family:'Inter',Helvetica] text-xs text-neutral-600">
                  {r.countries.map(c => (
                    <li key={c}>{t("common.bullet")} {t(`export.regions.${r.id}.countries.${c}`)}</li>
                  ))}
                </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Shipping & Logistics */}
      <section className="w-full bg-white py-16">
        {/* 🔹 Header (centered + constrained) */}
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 lg:px-8 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            {t("export.shipping.eyebrow")}
          </p>

          <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            {t("export.shipping.title")}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            {t("export.shipping.lead")}
          </p>
        </Reveal>

        {/* 🔹 Timeline (FULL WIDTH — no container) */}
        <div className="mt-14">
          <ProcessTimeline
            steps={[
              {
                eyebrow: t("common.step") + " 1",
                icon: <Ship className="h-5 w-5" />,
                title: t("export.shipping.steps.freight.title"),
                description: t("export.shipping.steps.freight.desc"),
                imageSrc: "/export/shipping_1777381084016.jpg",
              },
              {
                eyebrow: t("common.step") + " 2",
                icon: <FileText className="h-5 w-5" />,
                title: t("export.shipping.steps.docs.title"),
                description: t("export.shipping.steps.docs.desc"),
                imageSrc: "/export/olives_1777381084016.jpg",
              },
              {
                eyebrow: t("common.step") + " 3",
                icon: <Truck className="h-5 w-5" />,
                title: t("export.shipping.steps.delivery.title"),
                description: t("export.shipping.steps.delivery.desc"),
                imageSrc: "/export/truck_1777381986838.jpg",
              },
            ]}
          />
        </div>
      </section>

      {/* 8. Certifications & Standards */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("certifications.title")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("export.certificationsLead")}
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, index) => (
              <Reveal key={c.id} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <CertCard
                  title={t(`certifications.items.${c.id}.title`)}
                  desc={t(`certifications.items.${c.id}.description`)}
                  logo={c.logo}
                  testId={`cert-${c.id}`}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center text-white">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{t("export.ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("export.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#export-form">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]">
                {t("common.requestExportQuote")}
              </span>
            </a>
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {t("common.contactUs")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 10. Get in Touch */}
      <section id="export-form" className="scroll-mt-24 w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("contact.title")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("contact.subtitle")}
            </p>
          </Reveal>
          <form
            onSubmit={e => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mx-auto mt-8 max-w-3xl rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg sm:p-8"
            data-testid="form-export"
            >
              <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-wider text-[#4f6027]">{t("contact.eyebrow")}</p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input required placeholder={t("contact.form.name")} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-name" />
              <input required type="email" placeholder={t("contact.form.email")} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-email" />
              <input placeholder={t("contact.form.company") || "Company"} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-company" />
              <input placeholder={t("contact.form.country") || "Country"} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-country" />
            </div>
            <textarea required rows={4} placeholder={t("contact.form.message")} className="mt-4 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" data-testid="input-export-message" />
            <button
              type="submit"
              className="mt-5 w-full rounded-md bg-[#1F3D2B] py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-all hover:scale-[1.01] hover:bg-[#172e20]"
              data-testid="button-export-submit"
            >
              {submitted ? t("contact.form.success") : t("contact.form.submit")}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
