import { type CSSProperties } from "react";
import { Link } from "wouter";
import { Mail, Phone, MessageCircle, MapPin, Leaf, ShieldCheck, HeartHandshake } from "lucide-react";
import { Carousel } from "@/components/shared/Carousel";
import { greenOlives, certifications, stats } from "@/lib/productData";
import { StatCard, CertCard, IconCircle, GradientButton } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { ImageHoverCard } from "@/components/shared/ImageHoverCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO, organizationJsonLd, websiteJsonLd } from "@/components/shared/SEO";
import { SectionMotion } from "@/components/shared/SectionMotion";

const journeyImages: { src: string; titleKey?: string }[] = [
  { src: "/Home/Gallery/IMG_1244_1777236715376.jpg", titleKey: "home.journey.image1" },
  { src: "/Home/Gallery/IMG_1228_1777236747959.jpg", titleKey: "home.journey.image2" },
  { src: "/Home/Gallery/IMG_1284_1777236772557.jpg", titleKey: "home.journey.image3" },
  { src: "/Home/Gallery/alexander-schimmeck-wgORzBD2P8U-unsplash_1777236837961.jpg", titleKey: "home.journey.image4" },
  { src: "/Home/Gallery/mustafa-akin-aZemcS3SIm8-unsplash_1777236837962.jpg", titleKey: "home.journey.image5" },
  { src: "/Home/Gallery/IMG_1292_1777236807405.jpg", titleKey: "home.journey.image6" },
];

const COMPANY_LOCATION_URL = "https://maps.app.goo.gl/UY98TWRqUUcj24So8";

const motionDelay = (delay: number): CSSProperties =>
  ({ "--motion-delay": `${delay}ms` } as CSSProperties);

const itemMotionDelay = (index: number): CSSProperties =>
  motionDelay(Math.min(140 + index * 110, 700));

const statMotionDelay = (index: number): CSSProperties =>
  motionDelay(Math.min(120 + index * 100, 600));

const journeyMotionDirection = (index: number) => {
  if (index % 3 === 0) return "left";
  if (index % 3 === 2) return "right";
  return "up";
};

export default function Home() {
  const { t, dir } = useLanguage();
  const isRTL = dir === "rtl";
  return (
    <>
      <SEO
        title="Al Baraka | Egyptian Olives, Olive Oil & Pickled Vegetables Exporter"
        description="Al Baraka produces and exports premium Egyptian olives, olive oil, and pickled vegetables for distributors, retailers, food service, and private-label partners worldwide."
        path="/"
        image="/Home/productsSection/3greenolives.png"
        keywords={["Egyptian olives", "olive oil exporter Egypt", "pickled vegetables exporter", "private label olives", "Al Baraka olives"]}
        jsonLd={[organizationJsonLd(), websiteJsonLd()]}
      />
      <SidePageNav leftLabel={t("nav.about")} leftHref="/about" rightLabel={t("nav.products")} rightHref="/products" />
      {/* 1. Hero */}
      {/* 1. Hero */}
      <SectionMotion as="section" className="relative min-h-[460px] w-full overflow-hidden bg-[#1f2b14]">
        {/* Video Background */}
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/Home/vecteezy_hand-picking-an-olive-from-the-tree_39398149_1777119680293.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[rgba(20,40,20,0.3)]" />

        {/* Hero Content */}
        <div data-motion-child="up" style={motionDelay(0)} className="relative z-10 mx-auto flex min-h-[460px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-48 text-center text-white">
          <p className="mb-4 [font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#d0d8b6]">
            {t("home.eyebrow")}
          </p>

          <h1 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-6xl">
            {t("home.title")}
          </h1>

          <p className="mt-5 max-w-2xl [font-family:'Inter',Helvetica] text-base text-white/90 sm:text-lg">
            {t("home.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
              <GradientButton testId="button-hero-quote" asLink variant="gradient">
                {t("common.exploreExportSolutions")}
              </GradientButton>
            </Link>

            <Link href="/products">
              <span
                className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white `transition-colors hover:bg-white/10`"
                data-testid="button-hero-products"
              >
                {t("nav.products")}
              </span>
            </Link>
          </div>
        </div>
      </SectionMotion>

      {/* 2. Our Product Range */}
      <section className="w-full bg-[#F4F6EE] py-24">
        <div className="mx-auto w-full  px-6 lg:px-8">

          {/* Header */}
          <SectionMotion as="div">
            <div data-motion-child="up" style={motionDelay(0)} className="text-center">
              <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                {t("home.productRangeTitle")}
              </h2>

              <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
                {t("home.productRangeBody")}
              </p>
            </div>
          </SectionMotion>

          {/* Carousel */}
          <div className="mt-12" data-no-reveal="true">
            <Carousel items={greenOlives} showSideItems={false} />
          </div>

          {/* CTA */}
          <div className="mt-2 text-center">
            <Link href="/catalog">
              <span className="cursor-pointer [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                {t("common.viewAll")}
              </span>
            </Link>
          </div>

        </div>
      </section>

      {/* 3. Al Baraka By Numbers (image right) */}
      <SectionMotion as="section" className="relative w-full overflow-visible bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8" debugLabel="home-by-numbers">
        {/* Decorative Image */}
        <div
          className={`pointer-events-none absolute top-[55%] z-0 -translate-y-1/2 ${isRTL ? "left-0" : "right-0"
            }`}
        >
          <img
            src="/Home/premium_photo-1706800283391-8c85b14c529b_1777123395305.png"
            alt="Premium Egyptian olive branch"
            loading="lazy"
            decoding="async"
            className={`h-auto w-[420px] object-contain sm:w-[480px] lg:w-[560px] ${isRTL ? "scale-x-[-1]" : ""
              }`}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1248px]">

          {/* 🔹 Centered Title */}
          <div data-motion-child="up" style={motionDelay(0)} className="mx-auto max-w-[600px] text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("home.byNumbersTitle")}
            </h2>

            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("home.byNumbersBody")}
            </p>
          </div>

          {/* 🔹 Stats (LEFT aligned under it) */}
          <div className={`mt-24 max-w-[520px] ${isRTL ? "ml-auto text-right" : ""}`}>
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              {stats.map((s, index) => {
                const labelMap: Record<string, string> = {
                  "Countries Served": t("home.stats.countriesServed"),
                  "Years of Experience": t("home.stats.yearsExperience"),
                  "Quality Guarantee": t("home.stats.qualityGuarantee"),
                  "Tons Per Month": t("home.stats.tonsPerMonth"),
                };
                const translatedLabel = labelMap[s.label] ?? s.label;
                return (
                  <div key={s.label} data-motion-child="up" style={statMotionDelay(index)} className="h-full">
                    <StatCard value={s.value} label={translatedLabel} countUp />
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </SectionMotion>

      {/* 4. Certifications & Standards */}
      <SectionMotion as="section" className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8" debugLabel="home-certifications">
        <div className="mx-auto w-full max-w-[1248px]">
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("certifications.title")}
            </h2>

            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("certifications.subtitle")}
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, index) => (
              <div key={c.id} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <CertCard
                  title={t(`certifications.items.${c.id}.title`)}
                  desc={t(`certifications.items.${c.id}.description`)}
                  logo={c.logo}
                  testId={`cert-${c.id}`}
                />
              </div>
            ))}
          </div>
        </div>
      </SectionMotion>

      {/* 5. Our Journey */}
      <SectionMotion as="section" className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">

          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("home.journeyTitle")}
            </h2>

            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("home.journeyBody")}
            </p>
          </div>

          {/* 🔹 Bigger Grid */}
          <div className="mx-auto mt-12 grid max-w-[960px] grid-cols-2 gap-4 md:grid-cols-3">
            {journeyImages.map((item, i) => (
              <div key={i} data-motion-child={journeyMotionDirection(i)} style={itemMotionDelay(i)} className="h-full">
                <ImageHoverCard
                  src={item.src}
                  title={item.titleKey ? t(item.titleKey) : ""}
                  aspect="aspect-[1/1]"
                  rounded="rounded-xl"
                  testId={`journey-image-${i}`}
                />
              </div>
            ))}
          </div>

          <div data-motion-child="up" style={itemMotionDelay(journeyImages.length)} className="mt-10 text-center">
            <Link href="/gallery">
              <span
                className="cursor-pointer [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline"
                data-testid="link-viewall-journey"
              >
                {t("common.viewAll")}
              </span>
            </Link>
          </div>

        </div>
      </SectionMotion>

      {/* 6. Why Choose Al Baraka */}
      <SectionMotion as="section" className="w-full bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("products.ctaTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("products.ctaBody")}
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: <Leaf className="h-6 w-6" />, titleKey: "home.values.sustainable", bodyKey: "home.values.sustainableBody" },
              { icon: <ShieldCheck className="h-6 w-6" />, titleKey: "home.values.quality", bodyKey: "home.values.qualityBody" },
              { icon: <HeartHandshake className="h-6 w-6" />, titleKey: "home.values.customer", bodyKey: "home.values.customerBody" },
            ].map((c, index) => (
              <div key={c.titleKey} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <div className="rounded-xl bg-white p-6 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex justify-center">
                    <IconCircle size="lg">{c.icon}</IconCircle>
                  </div>
                  <h3 className="mt-4 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{t(c.titleKey!)}</h3>
                  <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{t(c.bodyKey!)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionMotion>

      {/* 7. Get in Touch */}
      <SectionMotion as="section" className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div data-motion-child="up" style={motionDelay(0)} className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("home.getInTouchTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("home.getInTouchBody")}
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { icon: <Mail className="h-5 w-5" />, titleKey: "contactOptions.email.title", value: "albarakaolives@yahoo.com" },
              { icon: <Phone className="h-5 w-5" />, titleKey: "contactOptions.phone.title", value: "+20 1010008002" },
              { icon: <MessageCircle className="h-5 w-5" />, titleKey: "contactOptions.whatsapp.title", value: "+20 1010008002" },
              { icon: <MapPin className="h-5 w-5" />, titleKey: "contactOptions.location.title", value: t("contact.info.addressFull"), href: COMPANY_LOCATION_URL },
            ].map((c, index) => {
              const Tag = c.href ? "a" : "div";
              return (
              <div key={c.titleKey} data-motion-child="up" style={itemMotionDelay(index)} className="h-full">
                <Tag href={c.href} target={c.href ? "_blank" : undefined} rel={c.href ? "noopener noreferrer" : undefined} className="block h-full rounded-xl border border-neutral-200 bg-white p-5 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg" data-testid={`contact-${c.titleKey.toLowerCase()}`}>
                  <div className="flex justify-center">
                    <IconCircle>{c.icon}</IconCircle>
                  </div>
                  <h4 className="mt-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{t(c.titleKey)}</h4>
                  <p className="mt-1 break-words [font-family:'Inter',Helvetica] text-xs text-neutral-600">{c.value}</p>
                </Tag>
              </div>
            )})}
          </div>
        </div>
      </SectionMotion>
    </>
  );
}
