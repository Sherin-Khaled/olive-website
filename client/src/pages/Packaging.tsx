import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTABand } from "@/components/shared/CTABand";
import { MotionStagger, MotionStaggerItem, MotionFadeIn } from "@/components/shared/MotionFadeIn";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { packagingOptions } from "@/lib/productData";

const labelOptions = [
  {
    title: { en: "Private Label", ar: "علامة تجارية خاصة" },
    body: { en: "Your brand, your design — we manufacture and pack to your spec.", ar: "علامتك التجارية وتصميمك — نصنع ونعبئ حسب مواصفاتك." },
  },
  {
    title: { en: "Co-Packing", ar: "تعبئة مشتركة" },
    body: { en: "Use our facilities for pilot runs or full-scale production.", ar: "استخدم منشآتنا لتشغيلات تجريبية أو إنتاج كامل." },
  },
  {
    title: { en: "Bulk Export", ar: "تصدير بالجملة" },
    body: { en: "FCL container loads of barrels and food-service containers.", ar: "حاويات كاملة من البراميل وعبوات الخدمات الغذائية." },
  },
];

export default function Packaging() {
  const { t, lang } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("packaging.eyebrow")}
        title={t("packaging.title")}
        subtitle={t("packaging.subtitle")}
        minHeight="min-h-[400px]"
      />

      <section className="w-full px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow="FORMATS" title="All Packaging Formats" description="Choose the format that suits your retail, food-service, or bulk export needs." />
          <MotionStagger className="mt-14 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packagingOptions.map((option) => (
              <MotionStaggerItem key={option.title}>
                <Card className="h-full rounded-2xl border-0 bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] transition-all hover:-translate-y-1 hover:shadow-[0px_12px_24px_-8px_rgba(79,96,39,0.25)]">
                  <CardContent className="flex h-full flex-col items-start gap-4 p-6">
                    <img className="h-12 w-12" src={option.icon} alt={option.title} />
                    <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium text-neutral-950">{option.title}</h3>
                    <p className="text-sm text-[#4a5565]">{option.description}</p>
                  </CardContent>
                </Card>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Label options */}
      <section className="w-full bg-[#f4f6ee] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow="LABELING" title={lang === "ar" ? "خدمات العلامة التجارية" : "Brand Services"} />
          <MotionStagger className="mt-14 grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
            {labelOptions.map((opt) => (
              <MotionStaggerItem key={opt.title.en}>
                <Card className="h-full rounded-2xl border border-[#4f6027]/15 bg-white shadow-none transition-all hover:-translate-y-1 hover:shadow-[0px_8px_24px_-8px_rgba(79,96,39,0.25)]">
                  <CardContent className="flex h-full flex-col items-start gap-3 p-6">
                    <h3 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium text-neutral-950">{opt.title[lang]}</h3>
                    <p className="text-base leading-6 text-[#364153]">{opt.body[lang]}</p>
                  </CardContent>
                </Card>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
          <MotionFadeIn delay={0.2} className="mt-12">
            <Link href="/contact">
              <Button className="h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 text-base font-medium text-white transition-transform hover:scale-[1.02] hover:bg-[#183121]">
                <span>{t("common.requestQuote")}</span>
                <ArrowRight className="ms-2 h-[18px] w-[18px] rtl:rotate-180" />
              </Button>
            </Link>
          </MotionFadeIn>
        </div>
      </section>

      <CTABand />
    </>
  );
}
