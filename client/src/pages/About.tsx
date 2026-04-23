import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTABand } from "@/components/shared/CTABand";
import { MotionFadeIn, MotionStagger, MotionStaggerItem } from "@/components/shared/MotionFadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Award, Globe2, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const values = [
  { icon: Leaf, title: { en: "Sustainable", ar: "مستدام" }, body: { en: "Drip-irrigated groves and zero-waste curing.", ar: "بساتين بالري بالتنقيط ومعالجة بدون هدر." } },
  { icon: Award, title: { en: "Certified", ar: "معتمد" }, body: { en: "HACCP, ISO 22000, and Halal certifications.", ar: "اعتمادات HACCP وISO 22000 وحلال." } },
  { icon: Globe2, title: { en: "Global", ar: "عالمي" }, body: { en: "Shipped to 30+ countries across four continents.", ar: "تشحن إلى أكثر من 30 دولة في أربع قارات." } },
  { icon: Users, title: { en: "Family-Run", ar: "عائلي" }, body: { en: "Three generations of Egyptian olive craft.", ar: "ثلاثة أجيال من حرفة الزيتون المصري." } },
];

export default function About() {
  const { t, lang } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        subtitle={t("about.subtitle")}
        minHeight="min-h-[420px]"
      />

      {/* Values */}
      <section className="w-full px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.values.title")} />
          <MotionStagger className="mt-14 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, body }) => (
              <MotionStaggerItem key={title.en}>
                <Card className="h-full rounded-2xl border-0 bg-[#f4f6ee] shadow-none transition-all hover:-translate-y-1 hover:shadow-[0px_8px_24px_-8px_rgba(79,96,39,0.3)]">
                  <CardContent className="flex h-full flex-col items-start gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4f6027] text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium text-neutral-950">
                      {title[lang]}
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] text-base leading-6 text-[#364153]">
                      {body[lang]}
                    </p>
                  </CardContent>
                </Card>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Quality */}
      <section className="w-full bg-[#f4f6ee] px-6 py-20 md:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1248px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <MotionFadeIn className="overflow-hidden rounded-2xl">
            <img
              src="/figmaAssets/imagewithfallback.png"
              alt="Quality control"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </MotionFadeIn>
          <MotionFadeIn delay={0.1} className="flex flex-col">
            <p className="[font-family:'Inter',Helvetica] text-sm font-semibold uppercase tracking-[1.4px] text-[#55672a]">
              QUALITY
            </p>
            <h2 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[1.15] text-neutral-950 sm:text-5xl">
              {t("about.quality.title")}
            </h2>
            <p className="mt-6 [font-family:'Inter',Helvetica] text-lg leading-[29.2px] text-[#364153]">
              {t("about.quality.body")}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { num: "1962", label: { en: "Founded", ar: "تأسست" } },
                { num: "30+", label: { en: "Countries", ar: "دولة" } },
                { num: "100%", label: { en: "Hand-Sorted", ar: "فرز يدوي" } },
              ].map(stat => (
                <div key={stat.num}>
                  <p className="[font-family:'EB_Garamond',Helvetica] text-3xl font-semibold text-[#4f6027] sm:text-4xl">
                    {stat.num}
                  </p>
                  <p className="mt-1 text-sm text-[#4a5565]">{stat.label[lang]}</p>
                </div>
              ))}
            </div>
          </MotionFadeIn>
        </div>
      </section>

      <CTABand />
    </>
  );
}
