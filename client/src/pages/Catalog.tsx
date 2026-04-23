import { useState } from "react";
import { PageHero } from "@/components/shared/PageHero";
import { ProductCard } from "@/components/shared/ProductCard";
import { CTABand } from "@/components/shared/CTABand";
import { MotionStagger, MotionStaggerItem } from "@/components/shared/MotionFadeIn";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { greenOlives, blackOlives, stuffedOlives, fullCatalog } from "@/lib/productData";

const categories = [
  { id: "all", label: { en: "All", ar: "الكل" } },
  { id: "green", label: { en: "Green Olives", ar: "زيتون أخضر" } },
  { id: "black", label: { en: "Black Olives", ar: "زيتون أسود" } },
  { id: "stuffed", label: { en: "Stuffed", ar: "محشو" } },
  { id: "specialties", label: { en: "Specialties", ar: "تخصصات" } },
] as const;

export default function Catalog() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<typeof categories[number]["id"]>("all");

  const items =
    filter === "all" ? fullCatalog
    : filter === "green" ? greenOlives
    : filter === "black" ? blackOlives
    : filter === "stuffed" ? stuffedOlives
    : fullCatalog.filter(p => p.id === "pickled-veg" || p.id === "olive-oil");

  return (
    <>
      <PageHero
        eyebrow={t("catalog.eyebrow")}
        title={t("catalog.title")}
        subtitle={t("catalog.subtitle")}
        minHeight="min-h-[360px]"
      />

      <section className="w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1248px] flex-col">
          <div className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map(cat => (
              <Button
                key={cat.id}
                variant={filter === cat.id ? "default" : "outline"}
                onClick={() => setFilter(cat.id)}
                className={
                  filter === cat.id
                    ? "rounded-full bg-[#4f6027] text-white hover:bg-[#3f4f1f]"
                    : "rounded-full border-[#4f6027]/30 text-[#4f6027] hover:bg-[#4f6027]/10"
                }
                data-testid={`button-filter-${cat.id}`}
              >
                {cat.label[lang]}
              </Button>
            ))}
          </div>

          <MotionStagger className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(item => (
              <MotionStaggerItem key={item.id}>
                <ProductCard title={item.title} description={item.description} image={item.image} highlighted />
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <CTABand />
    </>
  );
}
