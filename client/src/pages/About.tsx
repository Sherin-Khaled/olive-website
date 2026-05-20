import { Link } from "wouter";
import { Leaf, Droplet, Sprout, Factory, Sun, Settings, Package, Ship, Globe } from "lucide-react";
import { stats, certifications } from "@/lib/productData";
import { StatCard, CertCard, StepCard, IconCircle, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { ProcessTimeline } from "@/components/shared/ScrollProcessTimeline";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

// moved into component to access translation hook

export default function About() {
  const { t, dir } = useLanguage();
  const isRTL = dir === "rtl";
  const capabilities = [
    { icon: <Leaf className="h-5 w-5" />, titleKey: "about.capabilities.premium.title", bodyKey: "about.capabilities.premium.body" },
    { icon: <Droplet className="h-5 w-5" />, titleKey: "about.capabilities.oil.title", bodyKey: "about.capabilities.oil.body" },
    { icon: <Sprout className="h-5 w-5" />, titleKey: "about.capabilities.pickles.title", bodyKey: "about.capabilities.pickles.body" },
    { icon: <Factory className="h-5 w-5" />, titleKey: "about.capabilities.production.title", bodyKey: "about.capabilities.production.body" },
  ];

  const farmToTable = [
    { icon: <Sun className="h-5 w-5" />, titleKey: "about.process.cultivation.title", descriptionKey: "about.process.cultivation.desc" },
    { icon: <Settings className="h-5 w-5" />, titleKey: "about.process.processing.title", descriptionKey: "about.process.processing.desc" },
    { icon: <Package className="h-5 w-5" />, titleKey: "about.process.packaging.title", descriptionKey: "about.process.packaging.desc" },
    { icon: <Ship className="h-5 w-5" />, titleKey: "about.process.export.title", descriptionKey: "about.process.export.desc" },
  ];
  return (
    <>
      <SEO
        title="About Al Baraka | Egyptian Olive & Food Industries Company"
        description="Learn about Al Baraka, an Egyptian olive and food industries company operating since 2004 and exporting more than 90% of its production."
        path="/about"
        image="/about/olive_at_story_section_1777404809644.jpg"
        keywords={["Egyptian food industries", "Al Baraka olive company", "olive exporter Egypt", "Sharkia Governorate food manufacturer", "Egyptian olive production"]}
      />
      <SidePageNav leftLabel={t("nav.quality")} leftHref="/quality" rightLabel={t("nav.export")} rightHref="/export" />
      {/* 1. Hero */}
      <section
        className="relative w-full"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.4), rgba(20,40,20,0.4)), url('/export/lucio-patone-Gt4FnWPbjfo-unsplash_1777283704429.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal direction="up" className="mx-auto flex min-h-[300px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-48 text-center text-white">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#d0d8b6]">
            {t("brand.name")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium sm:text-5xl">
            {t("about.title")}
          </h1>
          <p className="mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85">
            {t("about.lead")}
          </p>
        </Reveal>
      </section>

      {/* 2. Our Story — Process Timeline */}
      <section className="w-full bg-white py-16">
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] px-4 text-center sm:px-6 lg:px-8">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            {t("about.storyEyebrow")}
          </p>

          <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            {t("about.storyTitle")}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            {t("about.storyLead")}
          </p>
        </Reveal>

        <div className="mt-14">
          <ProcessTimeline
            steps={[
              {
                eyebrow: t("about.timeline.founded.eyebrow"),
                icon: <Sprout className="h-5 w-5" />,
                title: t("about.timeline.founded.title"),
                description: t("about.timeline.founded.desc"),
                imageSrc: "/about/olive_at_story_section_1777404809644.jpg",
              },
              {
                eyebrow: t("about.timeline.growth.eyebrow"),
                icon: <Factory className="h-5 w-5" />,
                title: t("about.timeline.growth.title"),
                description: t("about.timeline.growth.desc"),
                videoSrc: "/about/vecteezy_olive-grove-during-sunset-on-a-hillside-in-a-mediterr_1777404740079.mp4", 
              },
              {
                eyebrow: t("about.timeline.export.eyebrow"),
                icon: <Ship className="h-5 w-5" />,
                title: t("about.timeline.export.title"),
                description: t("about.timeline.export.desc"),
                imageSrc: "/export/shipping_1777381084016.jpg",
              },
            ]}
          />
        </div>
      </section>

      {/* 3. Al Baraka By Numbers (image right) */}
      <section className="relative w-full overflow-visible bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        {/* Decorative Image */}
        <div
          className={`pointer-events-none absolute top-[55%] z-0 -translate-y-1/2 ${isRTL ? "left-0" : "right-0"
            }`}
        >
          <img
            src="/Home/premium_photo-1706800283391-8c85b14c529b_1777123395305.png"
            alt="Egyptian olive branch"
            loading="lazy"
            decoding="async"
            className={`h-auto w-[420px] object-contain sm:w-[480px] lg:w-[560px] ${isRTL ? "scale-x-[-1]" : ""
              }`}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1248px]">

          {/* 🔹 Centered Title */}
          <Reveal direction="up" className="mx-auto max-w-[600px] text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("about.byNumbersTitle")}
            </h2>

            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("about.byNumbersLead")}
            </p>
          </Reveal>

          {/* 🔹 Stats (LEFT aligned under it) */}
          <div className="mt-24 max-w-[520px]">
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              {stats.map((s, index) => {
                const labelMap: Record<string, string> = {
                  "Countries Served": t("home.stats.countriesServed"),
                  "Years of Experience": t("home.stats.yearsExperience"),
                  "Quality Guarantee": t("home.stats.qualityGuarantee"),
                  "Tons Per Month": t("home.stats.tonsPerMonth"),
                };
                return (
                  <Reveal key={s.label} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                    <StatCard value={s.value} label={labelMap[s.label] ?? s.label} />
                  </Reveal>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Products & Capabilities */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("about.capabilitiesTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("about.capabilitiesLead")}
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
            {capabilities.map((c, index) => (
              <Reveal key={c.titleKey} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <div className="h-full rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <IconCircle>{c.icon}</IconCircle>
                  <div>
                    <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{t(c.titleKey)}</h3>
                    <p className="mt-1 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{t(c.bodyKey)}</p>
                  </div>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Certifications & Standards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("about.certificationsTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("about.certificationsLead")}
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

      {/* 6. From Farm to Table */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("about.farmToTableTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("about.farmToTableLead")}
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {farmToTable.map((s, index) => (
              <Reveal key={s.titleKey} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <StepCard icon={s.icon} title={t(s.titleKey)} description={t(s.descriptionKey)} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { src: "/export/lucio-patone-Gt4FnWPbjfo-unsplash_1777283704429.jpg", alt: "Egyptian olive grove" },
              { src: "/about/factory_1777406966733.jpg", alt: "Al Baraka olive production facility" },
              { src: "/about/packaging3_1777407016559.png", alt: "Al Baraka olive packaging solutions" },
            ].map((image, i) => (
              <Reveal key={image.src} direction={i === 0 ? "left" : i === 2 ? "right" : "up"} delay={Math.min(i * 80, 400)} className="h-full">
                <div className="aspect-[4/3] overflow-hidden rounded-xl shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Global Presence */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="flex items-center justify-center gap-2 text-white">
            <Globe className="h-5 w-5" />
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium sm:text-3xl">{t("about.globalPresenceTitle")}</h2>
          </Reveal>
          <Reveal direction="up" delay={180} className="mt-2 text-center [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("about.globalPresenceLead")}
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { value: "35+", label: t("home.stats.countriesServed") },
              { value: "4", label: t("about.stats.continents") },
              { value: "100%", label: t("about.stats.exportQuality") },
            ].map((s, index) => (
              <Reveal key={s.label} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <div className="h-full rounded-xl bg-white/10 p-6 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10">
                  <StatCard value={s.value} label={s.label} dark />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Start Your Export Order Today */}
      <section className="w-full bg-white px-4 py-24 sm:px-6 lg:px-8">
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            {t("about.ctaTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            {t("about.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-[#1F3D2B] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(31,61,43,0.65)] transition-all hover:scale-[1.02] hover:bg-[#172e20]">
                {t("common.requestExportQuote")}
              </span>
            </Link>
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#1F3D2B] bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B] hover:text-white">
                {t("common.contactUs")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
