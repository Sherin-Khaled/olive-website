import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";
import { galleryCategories, galleryItems, type GalleryItem } from "@/lib/galleryData";

const orientationClass: Record<GalleryItem["orientation"], string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

export default function Gallery() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<(typeof galleryCategories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const activeItem = activeIndex === null ? null : filteredItems[activeIndex];

  const closeLightbox = () => setActiveIndex(null);

  const moveLightbox = (direction: -1 | 1) => {
    setActiveIndex((currentIndex) => {
      if (currentIndex === null) return currentIndex;

      return (currentIndex + direction + filteredItems.length) % filteredItems.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((currentIndex) => {
          if (currentIndex === null) return currentIndex;
          return (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        });
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((currentIndex) => {
          if (currentIndex === null) return currentIndex;
          return (currentIndex + 1) % filteredItems.length;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, filteredItems.length]);

  return (
    <>
      <SEO
        title="Gallery | Al Baraka Olives, Olive Oil & Pickled Products"
        description="View Al Baraka's product gallery featuring premium Egyptian olives, olive oil, pickled vegetables, packaging formats, and production highlights."
        path="/gallery"
        image="/gallery/IMG_1228.webp"
        keywords={["Egyptian olive gallery", "Al Baraka olives", "olive oil products", "pickled vegetables from Egypt", "olive packaging formats"]}
      />
      <SidePageNav leftLabel={t("nav.quality")} leftHref="/quality" rightLabel={t("nav.about")} rightHref="/about" />

      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.55), rgba(20,40,20,0.55)), url('/gallery/flor-saurina-xWijL2q3xAM-unsplash.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal direction="up" className="mx-auto flex min-h-[360px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-16 text-center text-white">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[3px] text-[#D0D8B6]">
            {t("gallery.eyebrow")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl">
            {t("gallery.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85 sm:text-base">
            {t("gallery.subtitle")}
          </p>
        </Reveal>
      </section>

      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {galleryCategories.map((cat) => (
              <button
                type="button"
                key={cat}
                className={`rounded-full px-4 py-1.5 [font-family:'Inter',Helvetica] text-xs font-medium transition-all hover:scale-[1.03] ${
                  cat === activeCategory
                    ? "bg-[#1F3D2B] text-white"
                    : "border border-[#1F3D2B]/30 text-[#1F3D2B] hover:bg-[#1F3D2B] hover:text-white"
                }`}
                onClick={() => {
                  setActiveCategory(cat);
                  closeLightbox();
                }}
                data-testid={`gallery-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat === "All" ? t("gallery.categories.all") : cat}
              </button>
            ))}
          </Reveal>

          {filteredItems.length > 0 ? (
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
              {filteredItems.map((item, i) => (
                <Reveal key={item.id} direction="up" delay={Math.min(i * 45, 360)} className="mb-6 break-inside-avoid">
                  <button
                    type="button"
                    className="group block w-full overflow-hidden rounded-[24px] bg-[#F7F4EA] text-left shadow-sm ring-1 ring-[#1F3D2B]/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B7C88A]"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Open ${item.title} image`}
                    data-testid={`gallery-item-${i}`}
                  >
                    <div className={`relative w-full overflow-hidden ${orientationClass[item.orientation]}`}>
                      <img
                        src={item.src}
                        alt={`${item.title} - ${item.category}`}
                        loading={i < 2 ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority={i < 2 ? "high" : "auto"}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="inline-flex rounded-full bg-white/15 px-3 py-1 [font-family:'Inter',Helvetica] text-[11px] font-semibold uppercase tracking-[1.8px] text-[#E6EBCF] ring-1 ring-white/25">
                          {item.category}
                        </span>
                        <h3 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-2xl font-medium leading-tight text-white drop-shadow-md">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="py-16 text-center [font-family:'Inter',Helvetica] text-sm text-[#1F3D2B]/70">
              No images found in this category.
            </p>
          )}
        </div>
      </section>

      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center text-white">
          <Camera className="mx-auto h-10 w-10 text-white/90" />
          <h2 className="mt-4 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">
            {t("gallery.ctaTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("gallery.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog" data-testid="link-gallery-catalog">
              <span className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]">
                {t("common.viewCatalog")}
              </span>
            </Link>
            <Link href="/contact#contact-form" data-testid="link-gallery-contact">
              <span className="inline-flex items-center justify-center rounded-md border border-white/70 px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {t("common.requestQuote")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-3 py-6 backdrop-blur-md sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} gallery preview`}
          onClick={closeLightbox}
          data-testid="gallery-lightbox"
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D0D8B6]"
            onClick={(event) => {
              event.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close gallery image"
            data-testid="gallery-lightbox-close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D0D8B6] sm:left-6"
            onClick={(event) => {
              event.stopPropagation();
              moveLightbox(-1);
            }}
            aria-label="Previous gallery image"
            data-testid="gallery-lightbox-previous"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D0D8B6] sm:right-6"
            onClick={(event) => {
              event.stopPropagation();
              moveLightbox(1);
            }}
            aria-label="Next gallery image"
            data-testid="gallery-lightbox-next"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            className="relative flex max-h-[88vh] w-[92vw] max-w-[1120px] flex-col overflow-hidden rounded-[28px] bg-[#101A12] p-3 shadow-2xl ring-1 ring-white/15 sm:w-[86vw] sm:p-4 xl:w-[80vw]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-h-0 items-center justify-center overflow-hidden rounded-[20px] bg-black/25">
              <img
                src={activeItem.src}
                alt={`${activeItem.title} - ${activeItem.category}`}
                loading="eager"
                decoding="async"
                className="max-h-[70vh] max-w-full object-contain sm:max-h-[74vh]"
                data-testid="gallery-lightbox-image"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-4 text-white">
              <div>
                <p className="[font-family:'Inter',Helvetica] text-[11px] font-semibold uppercase tracking-[2px] text-[#D0D8B6]">
                  {activeItem.category}
                </p>
                <h2 className="mt-1 [font-family:'EB_Garamond',Helvetica] text-2xl font-medium leading-tight sm:text-3xl">
                  {activeItem.title}
                </h2>
              </div>
              <p className="[font-family:'Inter',Helvetica] text-xs font-medium text-white/70">
                {activeIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
