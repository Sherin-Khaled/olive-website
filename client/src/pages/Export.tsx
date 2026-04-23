import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTABand } from "@/components/shared/CTABand";
import { MotionStagger, MotionStaggerItem, MotionFadeIn } from "@/components/shared/MotionFadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { Ship, FileCheck, PackageCheck, HeadphonesIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const markets = [
  "United States", "Canada", "United Kingdom", "Germany", "France", "Spain",
  "Italy", "Saudi Arabia", "UAE", "Kuwait", "Qatar", "Australia",
  "Japan", "South Korea", "Brazil", "Mexico",
];

const steps = [
  { icon: HeadphonesIcon, title: { en: "1. Inquiry", ar: "1. الاستفسار" }, body: { en: "Share your volumes, packaging needs, and destination port.", ar: "شارك أحجامك واحتياجات التعبئة وميناء الوجهة." } },
  { icon: FileCheck, title: { en: "2. Quotation", ar: "2. عرض السعر" }, body: { en: "Receive an FOB or CIF quote within one business day.", ar: "احصل على عرض FOB أو CIF خلال يوم عمل واحد." } },
  { icon: PackageCheck, title: { en: "3. Production", ar: "3. الإنتاج" }, body: { en: "We pack to your spec under HACCP-certified conditions.", ar: "نعبئ حسب مواصفاتك في ظروف معتمدة من HACCP." } },
  { icon: Ship, title: { en: "4. Shipment", ar: "4. الشحن" }, body: { en: "Loaded at Alexandria or Damietta with full documentation.", ar: "يتم التحميل في الإسكندرية أو دمياط مع وثائق كاملة." } },
];

export default function Export() {
  const { t, lang } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("export.eyebrow")}
        title={t("export.title")}
        subtitle={t("export.subtitle")}
        minHeight="min-h-[420px]"
      />

      {/* Markets */}
      <section className="w-full px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow="GLOBAL REACH" title={t("export.markets.title")} />
          <MotionStagger className="mt-14 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {markets.map(m => (
              <MotionStaggerItem key={m}>
                <div className="rounded-xl border border-[#4f6027]/15 bg-white px-5 py-4 text-center text-base font-medium text-[#1f3d2b] transition-all hover:-translate-y-1 hover:border-[#4f6027]/40 hover:bg-[#f4f6ee]">
                  {m}
                </div>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Process */}
      <section className="w-full bg-[#f4f6ee] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow="PROCESS" title={t("export.process.title")} />
          <MotionStagger className="mt-14 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, body }) => (
              <MotionStaggerItem key={title.en}>
                <Card className="h-full rounded-2xl border-0 bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] transition-all hover:-translate-y-1 hover:shadow-[0px_12px_24px_-8px_rgba(79,96,39,0.25)]">
                  <CardContent className="flex h-full flex-col items-start gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4f6027] text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium text-neutral-950">{title[lang]}</h3>
                    <p className="text-sm leading-5 text-[#4a5565]">{body[lang]}</p>
                  </CardContent>
                </Card>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Logistics */}
      <section className="w-full px-6 py-20 md:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1248px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <MotionFadeIn className="overflow-hidden rounded-2xl">
            <img
              src="/figmaAssets/imagewithfallback.png"
              alt="Export logistics"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </MotionFadeIn>
          <MotionFadeIn delay={0.1} className="flex flex-col">
            <p className="[font-family:'Inter',Helvetica] text-sm font-semibold uppercase tracking-[1.4px] text-[#55672a]">LOGISTICS</p>
            <h2 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[1.15] text-neutral-950 sm:text-5xl">
              {lang === "ar" ? "FCL، LCL، و FOB" : "FCL, LCL, and FOB"}
            </h2>
            <p className="mt-6 [font-family:'Inter',Helvetica] text-lg leading-[29.2px] text-[#364153]">
              {lang === "ar"
                ? "نعمل مع موزعي شحن موثوقين لتوصيل منتجاتنا إلى أي ميناء رئيسي في العالم. تتوفر شحنات الحاويات الكاملة وأقل من حاوية، مع وثائق التصدير الكاملة بما في ذلك شهادات المنشأ والصحة والحلال."
                : "We work with trusted freight forwarders to deliver to any major port in the world. FCL and LCL shipments are available, complete with export documentation including certificates of origin, health, and Halal."}
            </p>
          </MotionFadeIn>
        </div>
      </section>

      <CTABand />
    </>
  );
}
