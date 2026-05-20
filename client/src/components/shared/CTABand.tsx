import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MotionFadeIn } from "./MotionFadeIn";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface Props {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABand({
  title,
  subtitle,
  primaryLabel,
  primaryHref = "/contact#contact-form",
  secondaryLabel,
  secondaryHref = "/contact#contact-form",
}: Props) {
  const { t } = useLanguage();
  const ttl = title ?? t("cta.title");
  const sub = subtitle ?? t("cta.subtitle");
  const pri = primaryLabel ?? t("common.requestQuote");
  const sec = secondaryLabel ?? t("common.contactSales");

  return (
    <section
      className="w-full px-6 py-16 sm:px-10 md:px-12 lg:px-[63.6px] lg:py-20"
      style={{
        background:
          "linear-gradient(135deg,rgba(79,96,39,1) 0%,rgba(86,106,44,1) 36%,rgba(96,118,49,1) 64%,rgba(107,128,53,1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[992px] flex-col items-center justify-center text-center">
        <MotionFadeIn className="flex w-full max-w-[815px] flex-col items-center" as="header">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-[34px] font-medium leading-tight text-white sm:text-[40px] md:text-5xl md:leading-[48px]">
            {ttl}
          </h2>
          <p className="mt-6 max-w-[768px] [font-family:'Inter',Helvetica] text-base font-normal leading-7 text-white/90 sm:text-lg md:text-xl md:leading-[32.5px]">
            {sub}
          </p>
        </MotionFadeIn>
        <MotionFadeIn delay={0.1} className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href={primaryHref}>
            <Button
              variant="ghost"
              className="h-auto rounded-xl bg-white px-6 py-4 [font-family:'Inter',Helvetica] text-lg font-normal leading-7 text-[#4f6027] shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] transition-transform hover:bg-white/95 hover:scale-[1.02]"
              data-testid="button-cta-primary"
            >
              {pri}
            </Button>
          </Link>
          <Link href={secondaryHref}>
            <Button
              variant="ghost"
              className="h-auto rounded-xl border-[1.6px] border-white bg-transparent px-6 py-4 [font-family:'Inter',Helvetica] text-lg font-normal leading-7 text-white shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] transition-transform hover:bg-white/10 hover:scale-[1.02]"
              data-testid="button-cta-secondary"
            >
              {sec}
            </Button>
          </Link>
        </MotionFadeIn>
      </div>
    </section>
  );
}
