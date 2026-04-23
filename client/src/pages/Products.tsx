import { Card, CardContent } from "@/components/ui/card";
import { ImportInquiryCtaSection } from "./sections/ImportInquiryCtaSection";
import { PackagingOptionsSection } from "./sections/PackagingOptionsSection";
import { PremiumOlivesHeroSection } from "./sections/PremiumOlivesHeroSection";
import { ProductVarietyInfoSection } from "./sections/ProductVarietyInfoSection";
import { SiteFooterSection } from "./sections/SiteFooterSection";
import { SpecialtiesHighlightSection } from "./sections/SpecialtiesHighlightSection";
import { StuffedOlivesShowcaseSection } from "./sections/StuffedOlivesShowcaseSection";
import { TopNavigationSection } from "./sections/TopNavigationSection";
import { VarietyCarouselSection } from "./sections/VarietyCarouselSection";

const pageSections = [
  { id: "hero", component: PremiumOlivesHeroSection },
  { id: "variety-carousel", component: VarietyCarouselSection },
  { id: "product-variety-info", component: ProductVarietyInfoSection },
  { id: "stuffed-olives-showcase", component: StuffedOlivesShowcaseSection },
  { id: "specialties-highlight", component: SpecialtiesHighlightSection },
  { id: "packaging-options", component: PackagingOptionsSection },
  { id: "import-inquiry-cta", component: ImportInquiryCtaSection },
  { id: "site-footer", component: SiteFooterSection },
];

export const Products = (): JSX.Element => {
  return (
    <>
      <div className="sr-only">
        <p>
          The image shows a single long product page with a thin top navigation
          bar, followed by stacked full-width sections in this order: premium
          olives hero, variety carousel, product variety information, stuffed
          olives showcase, specialties highlight, packaging options, import
          inquiry call to action, and site footer.
        </p>
      </div>
      <main
        className="w-full bg-white text-brandtextprimary"
        data-id="products-screen"
      >
        <TopNavigationSection />
        <Card className="h-auto w-full rounded-none border-0 bg-transparent shadow-none">
          <CardContent className="flex flex-col gap-0 p-0">
            {pageSections.map(({ id, component: SectionComponent }) => (
              <section
                key={id}
                id={id}
                className="relative w-full"
                data-id={id}
              >
                <SectionComponent />
              </section>
            ))}
          </CardContent>
        </Card>
      </main>
    </>
  );
};
