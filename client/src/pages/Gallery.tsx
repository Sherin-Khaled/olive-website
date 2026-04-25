import { Link } from "wouter";
import { Camera } from "lucide-react";
import { ImageHoverCard } from "@/components/shared/ImageHoverCard";
import { BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";

const galleryItems: { title: string; src: string; category: string }[] = [
  { title: "Premium Green Olives", src: "/figmaAssets/green-olives-1.png", category: "Products" },
  { title: "Black Olive Selection", src: "/figmaAssets/black-olives-1.png", category: "Products" },
  { title: "Stuffed Olive Variety", src: "/figmaAssets/jalepeno-3.png", category: "Products" },
  { title: "Pickled Vegetables", src: "/figmaAssets/pickles-1.png", category: "Products" },
  { title: "Whole Green Olives", src: "/figmaAssets/green-olives-1-1.png", category: "Products" },
  { title: "Glass Jar Packaging", src: "/figmaAssets/container.svg", category: "Packaging" },
  { title: "Tin Can Packaging", src: "/figmaAssets/container-1.svg", category: "Packaging" },
  { title: "Plastic Container", src: "/figmaAssets/container-2.svg", category: "Packaging" },
  { title: "Pouch Packaging", src: "/figmaAssets/container-3.svg", category: "Packaging" },
  { title: "Bulk Drum", src: "/figmaAssets/container-4.svg", category: "Packaging" },
  { title: "Olive Grove", src: "/figmaAssets/imagewithfallback.png", category: "Farm" },
  { title: "Production Floor", src: "/figmaAssets/imagewithfallback.png", category: "Factory" },
];

const categories = ["All", "Products", "Packaging", "Farm", "Factory"];

export default function Gallery() {
  return (
    <>
      <SidePageNav leftLabel="Quality" leftHref="/quality" rightLabel="About" rightHref="/about" />

      {/* 1. Hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.55), rgba(20,40,20,0.55)), url('/figmaAssets/imagewithfallback.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[360px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-16 text-center text-white">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[3px] text-[#D0D8B6]">
            Visual Showcase
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl">
            Our Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85 sm:text-base">
            A look inside Al Baraka — our products, packaging, farms, and the people behind every shipment.
          </p>
        </div>
      </section>

      {/* 2. Gallery Grid */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {categories.map(cat => (
              <span
                key={cat}
                className={`rounded-full px-4 py-1.5 [font-family:'Inter',Helvetica] text-xs font-medium ${
                  cat === "All"
                    ? "bg-[#4f6027] text-white"
                    : "border border-[#4f6027]/30 text-[#4f6027]"
                }`}
                data-testid={`gallery-category-${cat.toLowerCase()}`}
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {galleryItems.map((item, i) => (
              <ImageHoverCard
                key={`${item.title}-${i}`}
                src={item.src}
                title={item.title}
                aspect="aspect-square"
                rounded="rounded-xl"
                testId={`gallery-item-${i}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <Camera className="mx-auto h-10 w-10 text-white/90" />
          <h2 className="mt-4 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">
            Want to See More?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            Request a full product catalog or schedule a virtual tour of our facility.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog" data-testid="link-gallery-catalog">
              <span className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027] transition-transform hover:scale-[1.02]">
                View Catalog
              </span>
            </Link>
            <Link href="/contact" data-testid="link-gallery-contact">
              <span className="inline-flex items-center justify-center rounded-md border border-white/70 px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Request a Tour
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
