import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/shared/ProductCard";
import { CTABand } from "@/components/shared/CTABand";
import { MotionFadeIn, MotionStagger, MotionStaggerItem } from "@/components/shared/MotionFadeIn";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { greenOlives, blackOlives } from "@/lib/productData";

export default function Home() {
  const { t } = useLanguage();
  const featured = [greenOlives[1], blackOlives[1], greenOlives[0]];

  return (
    <>
      <PageHero
        eyebrow={t("home.eyebrow")}
        title={t("home.title")}
        subtitle={t("home.subtitle")}
      >
        <Link href="/products">
          <Button
            className="h-auto rounded-[10px] px-[46px] py-[15px] [font-family:'Inter',Helvetica] text-base font-bold leading-6 text-white shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] bg-gradient-to-r from-[#4f6027] to-[#6b8035] transition-transform hover:scale-[1.02] hover:opacity-95"
            data-testid="button-hero-products"
          >
            {t("common.viewProducts")}
          </Button>
        </Link>
        <Link href="/about">
          <Button
            variant="outline"
            className="h-auto rounded-[10px] border-[1.6px] border-[#55672a] bg-white/40 px-[47px] py-[15px] [font-family:'Inter',Helvetica] text-base font-bold leading-6 text-[#55672a] backdrop-blur-sm transition-transform hover:scale-[1.02] hover:bg-white/60"
            data-testid="button-hero-about"
          >
            {t("common.learnMore")}
          </Button>
        </Link>
      </PageHero>

      {/* Featured */}
      <section className="w-full px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
          <SectionHeading
            eyebrow={t("home.featured.eyebrow")}
            title={t("home.featured.title")}
          />
          <MotionStagger className="mt-14 grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(item => (
              <MotionStaggerItem key={item.id}>
                <ProductCard title={item.title} description={item.description} image={item.image} highlighted />
              </MotionStaggerItem>
            ))}
          </MotionStagger>
          <MotionFadeIn delay={0.15} className="mt-10">
            <Link href="/catalog">
              <Button
                variant="ghost"
                className="h-auto gap-2 p-0 text-[#1f3d2b] hover:bg-transparent hover:opacity-80"
                data-testid="button-home-viewcatalog"
              >
                <span className="[font-family:'Inter',Helvetica] text-lg font-medium">
                  {t("common.viewAll")}
                </span>
                <ArrowRight className="h-5 w-5 rtl:rotate-180" />
              </Button>
            </Link>
          </MotionFadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="w-full bg-[#f4f6ee] px-6 py-20 md:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1248px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <MotionFadeIn className="overflow-hidden rounded-2xl">
            <img
              src="/figmaAssets/imagewithfallback.png"
              alt="Olive grove heritage"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </MotionFadeIn>
          <MotionFadeIn delay={0.1} className="flex flex-col items-start">
            <p className="[font-family:'Inter',Helvetica] text-sm font-semibold uppercase tracking-[1.4px] text-[#55672a]">
              {t("home.story.eyebrow")}
            </p>
            <h2 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[1.15] text-neutral-950 sm:text-5xl">
              {t("home.story.title")}
            </h2>
            <p className="mt-6 [font-family:'Inter',Helvetica] text-lg leading-[29.2px] text-[#364153]">
              {t("home.story.body")}
            </p>
            <Link href="/about">
              <Button className="mt-10 h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 text-white transition-transform hover:scale-[1.02] hover:bg-[#183121]">
                <span>{t("common.learnMore")}</span>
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
