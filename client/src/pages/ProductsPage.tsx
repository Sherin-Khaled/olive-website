import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Carousel } from "@/components/shared/Carousel";
import { AnimatedStuffedOlives } from "@/components/shared/AnimatedStuffedOlives";
import { CTABand } from "@/components/shared/CTABand";
import { MotionFadeIn } from "@/components/shared/MotionFadeIn";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { greenOlives, blackOlives, packagingOptions } from "@/lib/productData";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("products.eyebrow")}
        title={t("products.title")}
        subtitle={t("products.subtitle")}
      >
        <Link href="/catalog">
          <Button className="h-auto rounded-[10px] bg-gradient-to-r from-[#4f6027] to-[#6b8035] px-[46px] py-[15px] text-base font-bold text-white shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] transition-transform hover:scale-[1.02] hover:opacity-95">
            {t("common.viewProducts")}
          </Button>
        </Link>
        <Link href="/packaging">
          <Button
            variant="outline"
            className="h-auto rounded-[10px] border-[1.6px] border-[#55672a] bg-white/40 px-[47px] py-[15px] text-base font-bold text-[#55672a] backdrop-blur-sm transition-transform hover:scale-[1.02] hover:bg-white/60"
          >
            {t("common.viewPackaging")}
          </Button>
        </Link>
      </PageHero>

      {/* Green olives carousel */}
      <section className="relative w-full px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow="PRODUCT VARIETY" title="Green Olives" description="Available whole, sliced, pitted, and stuffed — prepared for retail and export markets.">
            <Link href="/catalog">
              <Button variant="ghost" className="mt-8 h-auto gap-2 p-0 hover:bg-transparent hover:opacity-80">
                <span className="text-lg font-medium text-[#1f3d2b]">{t("common.exploreVariety")}</span>
                <ArrowRight className="h-5 w-5 text-[#1f3d2b] rtl:rotate-180" />
              </Button>
            </Link>
          </SectionHeading>
          <div className="mt-16 w-full">
            <Carousel items={greenOlives} />
          </div>
        </div>
      </section>

      {/* Black olives carousel */}
      <section className="w-full bg-[#f4f6ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading eyebrow="PRODUCT VARIETY" title="Black Olives" description="High-quality black olives processed under controlled conditions to ensure consistent taste, color, and quality.">
            <Link href="/catalog">
              <Button variant="ghost" className="mt-8 h-auto gap-2 p-0 hover:bg-transparent hover:opacity-80">
                <span className="text-lg font-medium text-[#1f3d2b]">{t("common.exploreVariety")}</span>
                <ArrowRight className="h-5 w-5 text-[#1f3d2b] rtl:rotate-180" />
              </Button>
            </Link>
          </SectionHeading>
          <div className="mt-16 w-full">
            <Carousel items={blackOlives} autoPlayMs={4000} />
          </div>
        </div>
      </section>

      {/* Stuffed olives showcase with rotating bg */}
      <section className="relative w-full bg-white px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center">
          <SectionHeading
            eyebrow="PREMIUM SELECTION"
            title="Stuffed Olives"
            description="Our premium stuffed olives are carefully selected and filled with high-quality ingredients to deliver rich flavor and consistent quality. Designed for retail, food service, and export markets."
          />
          <AnimatedStuffedOlives />
        </div>
      </section>

      {/* Specialties */}
      <section className="relative w-full" style={{ background: "linear-gradient(0deg,rgba(244,246,238,1) 0%,rgba(250,247,240,1) 100%)" }}>
        <div className="grid min-h-[574px] grid-cols-1 md:grid-cols-2">
          <MotionFadeIn className="flex items-center justify-center px-8 py-16 md:px-10 lg:px-16">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/figmaAssets/pickles-1.png"
                alt="Pickled specialties"
                className="h-auto w-full max-w-[373px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </MotionFadeIn>
          <MotionFadeIn delay={0.1} className="bg-[#d0d8b6] px-8 py-16 md:px-10 lg:px-14">
            <div className="flex h-full items-center">
              <div className="flex max-w-[536px] flex-col items-start">
                <h2 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[48px] text-neutral-950 md:text-5xl">
                  Specialties
                </h2>
                <p className="mt-6 max-w-[532px] [font-family:'Inter',Helvetica] text-lg leading-[29.2px] text-[#364153]">
                  We offer a diverse range of pickled products, prepared using traditional methods and carefully selected ingredients to ensure quality, flavor, and consistency across every product.
                </p>
                <Link href="/catalog">
                  <Button className="mt-12 h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 text-base font-medium text-white transition-transform hover:scale-[1.02] hover:bg-[#1f3d2b]/90">
                    <span>View Full Range</span>
                    <ArrowRight className="ms-2 h-[18px] w-[18px] rtl:rotate-180" />
                  </Button>
                </Link>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>

      {/* Packaging preview */}
      <section className="relative w-full px-6 py-20 md:px-10 lg:px-16 xl:px-24">
        <div className="mx-auto grid max-w-[1248px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,536px)_minmax(320px,426px)] lg:justify-between lg:gap-16">
          <div className="flex w-full flex-col items-start">
            <MotionFadeIn className="flex w-full flex-col items-start gap-6">
              <p className="text-sm font-normal uppercase tracking-[1.4px] text-[#4a5565]">{t("packaging.eyebrow")}</p>
              <h2 className="[font-family:'EB_Garamond',Helvetica] text-[40px] font-medium leading-[48px] text-neutral-950 md:text-5xl">
                {t("packaging.title")}
              </h2>
              <p className="text-lg leading-[29.2px] text-[#364153]">{t("packaging.subtitle")}</p>
            </MotionFadeIn>
            <div className="mt-10 flex w-full flex-col items-start gap-12">
              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                {packagingOptions.map((option) => (
                  <Card
                    key={option.title}
                    className="rounded-[14px] border-0 bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] transition-all hover:shadow-[0px_8px_16px_-4px_#0000001a] hover:-translate-y-1"
                  >
                    <CardContent className="flex min-h-[110px] items-start gap-3 p-4">
                      <img className="h-10 w-10 shrink-0" alt={option.title} src={option.icon} />
                      <div className="flex min-w-0 flex-col items-start gap-1 pt-0.5">
                        <h3 className="text-lg leading-[27px] text-neutral-950">{option.title}</h3>
                        <p className="text-sm text-[#4a5565]">{option.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="flex flex-wrap items-start gap-4">
                <Link href="/packaging">
                  <Button className="h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 text-base font-medium text-white transition-transform hover:scale-[1.02] hover:bg-[#183121]">
                    <span>{t("common.viewPackaging")}</span>
                    <ArrowRight className="ms-2 h-[18px] w-[18px] rtl:rotate-180" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="h-auto rounded-xl border-[1.6px] border-[#1f3d2b] bg-transparent px-6 py-4 text-[#1f3d2b] transition-transform hover:scale-[1.02] hover:bg-[#1f3d2b]/5">
                    {t("common.requestQuote")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          <MotionFadeIn delay={0.1} className="w-full overflow-hidden rounded-2xl">
            <img
              src="/figmaAssets/imagewithfallback.png"
              alt="Jar packaging filled with olives"
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </MotionFadeIn>
        </div>
      </section>

      <CTABand />
    </>
  );
}
