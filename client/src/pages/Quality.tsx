import { Link } from "wouter";
import { ShieldCheck, Award, Microscope, ClipboardCheck, Leaf, Factory, BadgeCheck, FlaskConical } from "lucide-react";
import { certifications } from "@/lib/productData";
import { CertCard, IconCircle, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

const standards = [
  { id: "foodSafety", icon: <ShieldCheck className="h-5 w-5" /> },
  { id: "naturalSourcing", icon: <Leaf className="h-5 w-5" /> },
  { id: "labVerified", icon: <FlaskConical className="h-5 w-5" /> },
  { id: "exportPackaging", icon: <BadgeCheck className="h-5 w-5" /> },
];

const inspectionSteps = [
  { id: "raw", icon: <Leaf className="h-5 w-5" /> },
  { id: "process", icon: <Factory className="h-5 w-5" /> },
  { id: "lab", icon: <Microscope className="h-5 w-5" /> },
  { id: "audit", icon: <ClipboardCheck className="h-5 w-5" /> },
];

export default function Quality() {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title="Quality Standards | Certified Egyptian Olive & Food Products"
        description="Al Baraka follows strict quality control and food safety standards for olive, olive oil, and pickled vegetable production and export."
        path="/quality"
        image="/quality/olivesbg_1777461771257.png"
        keywords={["certified Egyptian olives", "food safety olive products", "olive quality standards", "Egyptian food industries", "pickled vegetable production"]}
      />
      <SidePageNav leftLabel={t("nav.about")} leftHref="/about" rightLabel={t("nav.gallery")} rightHref="/gallery" />

      {/* 1. Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(31,61,43,0), rgba(31,40,20,0.55)), url('/quality/olivesbg_1777461771257.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal direction="up" className="mx-auto flex min-h-[420px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-40 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[3px] text-[#1F3D2B]">
            {t("quality.eyebrow")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl text-white">
            {t("quality.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85 sm:text-base">
            {t("quality.subtitle")}
          </p>
        </Reveal>
      </section>

      {/* 2. Quality Standards */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              {t("quality.standardsEyebrow")}
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("quality.standardsTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("quality.standardsLead")}
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map((s, index) => (
              <Reveal key={s.id} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <div
                className="flex h-full flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                data-testid={`standard-${s.id}`}
                >
                <IconCircle>{s.icon}</IconCircle>
                <h3 className="mt-3 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
                  {t(`quality.standards.${s.id}.title`)}
                </h3>
                <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{t(`quality.standards.${s.id}.body`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Certifications & Compliance */}
      <section className="w-full bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              {t("quality.complianceEyebrow")}
            </p>

            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("quality.complianceTitle")}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("quality.complianceLead")}
            </p>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-[960px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* 4. Production & Inspection Process */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
              {t("quality.processEyebrow")}
            </p>
            <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("quality.processTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("quality.processLead")}
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {inspectionSteps.map((step, i) => (
              <Reveal key={step.id} direction="up" delay={Math.min(i * 80, 400)} className="h-full">
                <div
                className="relative flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                data-testid={`process-step-${i + 1}`}
                >
                <div
                  className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full [font-family:'Inter',Helvetica] text-sm font-semibold text-white"
                  style={{ background: BRAND_GRADIENT }}
                >
                  {i + 1}
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-[#4f6027]">{step.icon}</div>
                  <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
                    {t(`quality.inspection.${step.id}.title`)}
                  </h3>
                </div>
                <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{t(`quality.inspection.${step.id}.body`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center text-white">
          <Award className="mx-auto h-10 w-10 text-white/90" />
          <h2 className="mt-4 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">
            {t("quality.ctaTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("quality.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact#contact-form" data-testid="link-quality-contact">
              <span className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]">
                {t("quality.talkToTeam")}
              </span>
            </Link>
            <Link href="/export" data-testid="link-quality-export">
              <span className="inline-flex items-center justify-center rounded-md border border-white/70 px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {t("quality.exploreExport")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
