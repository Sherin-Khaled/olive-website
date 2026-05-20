import { Link } from "wouter";
import { cansSizes, jarSizes, pouchSizes } from "@/lib/productData";
import { GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

const packagingImage = (fileName: string) => `/packaging/${encodeURIComponent(fileName)}`;
const firstSixPackagingImage = (fileName: string) => `/packaging/first6images/${encodeURIComponent(fileName)}`;

const galleryImages = [
  {
    src: firstSixPackagingImage("amin-DOxGz130lfI-unsplash-optimized.jpg"),
    alt: "Assorted olives ready for packaging",
  },
  {
    src: firstSixPackagingImage("brooke-lark-kwaP8ybRPWk-unsplash-optimized.jpg"),
    alt: "Glass jar olive and pickled product packaging assortment",
  },
  {
    src: firstSixPackagingImage("elie-dib-oIW078LjZzs-unsplash-optimized.jpg"),
    alt: "Olive jar packaging display",
  },
  {
    src: firstSixPackagingImage("engin-akyurt-IQgenUQ5ZV4-unsplash (1)-optimized.jpg"),
    alt: "Stuffed olive glass jar packaging",
  },
  {
    src: firstSixPackagingImage("mehmet-uzut-UqPfy1TYyYI-unsplash-optimized.jpg"),
    alt: "Packed pickled products in glass jars",
  },
  {
    src: firstSixPackagingImage("roberta-sorge-uOBApnN_K7w-unsplash (1).jpg"),
    alt: "Olive oil bottle packaging",
  },
];

const packagingSizeImages: Record<string, { image: string; imageAlt: string }> = {
  "3½ CYL": {
    image: packagingImage("3½ CYL JAR-optimized.png"),
    imageAlt: "3½ CYL olive can packaging",
  },
  "12 oz": {
    image: packagingImage("cans12oz.png"),
    imageAlt: "12 oz olive can packaging",
  },
  "16 oz": {
    image: packagingImage("cans16oz.png"),
    imageAlt: "16 oz olive can packaging",
  },
  "32 oz": {
    image: packagingImage("cans32oz.png"),
    imageAlt: "32 oz olive can packaging",
  },
  "1 Gallon": {
    image: packagingImage("1Gallon-optimized.png"),
    imageAlt: "1 gallon olive jar packaging",
  },
  "2 Gallon": {
    image: packagingImage("2Gallon.png"),
    imageAlt: "2 gallon olive jar packaging",
  },
  "5 Gallon": {
    image: packagingImage("5Gallon-optimized.png"),
    imageAlt: "5 gallon olive jar packaging",
  },
  "Custom Size": {
    image: packagingImage("Custom Size-optimized.png"),
    imageAlt: "Custom size olive packaging container",
  },
  "200g": {
    image: packagingImage("200g glass jar-optimized.png"),
    imageAlt: "Glass jar olive packaging 200g",
  },
  "400g": {
    image: packagingImage("400g glass-optimized.png"),
    imageAlt: "Glass jar olive packaging 400g",
  },
  "850g": {
    image: packagingImage("850g glass jar-optimized.png"),
    imageAlt: "Glass jar olive packaging 850g",
  },
  "3 kg": {
    image: packagingImage("3kg glass jar-optimized.png"),
    imageAlt: "Glass jar olive packaging 3kg",
  },
  "pouch-200g": {
    image: packagingImage("200g flexible pouches.png"),
    imageAlt: "Flexible pouch olive packaging 200g",
  },
  "500g": {
    image: packagingImage("500g flexible pouches.png"),
    imageAlt: "Flexible pouch olive packaging 500g",
  },
  "1 kg": {
    image: packagingImage("1kg flexible pouches.png"),
    imageAlt: "Flexible pouch olive packaging 1kg",
  },
  "2 kg": {
    image: packagingImage("2KG flexible pouches.png"),
    imageAlt: "Flexible pouch olive packaging 2kg",
  },
};

const plasticContainerItems = [
  {
    titleKey: "packaging.containers.5kg.title",
    descriptionKey: "packaging.containers.5kg.description",
    image: packagingImage("plastic-container-5kg.png"),
    imageAlt: "Plastic container olive packaging 5kg",
    testId: "plastic-container-5kg",
  },
  {
    titleKey: "packaging.containers.10kg.title",
    descriptionKey: "packaging.containers.10kg.description",
    image: packagingImage("plastic-container-10kg.png"),
    imageAlt: "Plastic container olive packaging 10kg",
    testId: "plastic-container-10kg",
  },
];

const plasticBarrelItems = [
  {
    titleKey: "packaging.barrels.small.title",
    descriptionKey: "packaging.barrels.small.description",
    image: packagingImage("plastic-barrel-small.png"),
    imageAlt: "Small plastic barrel for bulk olive packaging",
    testId: "plastic-barrel-small",
  },
  {
    titleKey: "packaging.barrels.large.title",
    descriptionKey: "packaging.barrels.large.description",
    image: packagingImage("plastic-barrel-large.png"),
    imageAlt: "Plastic barrel for bulk olive export",
    testId: "plastic-barrel-large",
  },
];

type PackagingSize = {
  label: string;
  sub: string;
  image?: string;
  imageAlt?: string;
};

function cleanPackagingLabel(label: string) {
  return label.replace("Â", "");
}

function withPackagingImage(size: PackagingSize, keyOverride?: string): PackagingSize {
  const label = cleanPackagingLabel(size.label);
  return {
    ...size,
    label,
    ...packagingSizeImages[keyOverride ?? label],
  };
}

function PackagingSizeCard({
  label,
  sub,
  image,
  imageAlt,
  transparent = false,
}: PackagingSize & { transparent?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-xl text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        transparent ? "bg-transparent" : "border border-neutral-200 bg-white shadow-sm"
      }`}
      data-testid={`size-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      <div className={`flex h-32 items-center justify-center ${transparent ? "" : "bg-neutral-100"}`}>
        {image ? (
          <img
            src={image}
            alt={imageAlt ?? `${label} olive packaging`}
            loading="lazy"
            decoding="async"
            className="h-36 w-36 max-h-full max-w-full object-contain object-center sm:h-40 sm:w-40 lg:h-44 lg:w-44"
          />
        ) : (
          <div className="h-20 w-16 rounded-md bg-gradient-to-b from-neutral-300 to-neutral-400" />
        )}
      </div>
      <div className="px-3 py-3">
        <div className="[font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{label}</div>
        <div className="mt-0.5 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{sub}</div>
      </div>
    </div>
  );
}

type PackagingImageItem = {
  titleKey: string;
  descriptionKey: string;
  image: string;
  imageAlt: string;
  testId: string;
};

function PackagingImageCard({ item, title, description }: { item: PackagingImageItem; title: string; description: string }) {
  return (
    <div
      className="h-full overflow-hidden rounded-xl text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
      data-testid={`packaging-${item.testId}`}
    >
      <div className="flex h-64 items-center justify-center sm:h-72">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full max-h-[260px] w-full max-w-[340px] object-contain object-center sm:max-h-[300px]"
        />
      </div>
      <div className="px-3 py-4">
        <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{title}</h3>
        <p className="mx-auto mt-1 max-w-xs [font-family:'Inter',Helvetica] text-sm text-neutral-600">{description}</p>
      </div>
    </div>
  );
}

function PackagingImageSection({
  title,
  body,
  items,
  translate,
  tinted = false,
}: {
  title: string;
  body: string;
  items: PackagingImageItem[];
  translate: (key: string) => string;
  tinted?: boolean;
}) {
  return (
    <section className={`w-full px-4 py-16 sm:px-6 lg:px-8 ${tinted ? "bg-[#F4F6EE]" : "bg-white"}`}>
      <div className="mx-auto w-full max-w-[1248px]">
        <Reveal direction="up" className="text-center">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
            {body}
          </p>
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.testId} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
              <PackagingImageCard item={item} title={translate(item.titleKey)} description={translate(item.descriptionKey)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Packaging() {
  const { t } = useLanguage();
  const cansPackagingSizes = cansSizes.map((size) => withPackagingImage(size));
  const jarPackagingSizes = jarSizes.map((size) => withPackagingImage(size));
  const pouchPackagingSizes = pouchSizes.map((size) =>
    withPackagingImage(size, size.label === "200g" ? "pouch-200g" : undefined)
  );

  return (
    <>
      <SEO
        title="Packaging Solutions | Olive & Pickle Packaging for Export"
        description="Discover flexible packaging solutions for olives, olive oil, and pickled vegetables, including jars, cans, pouches, bulk packaging, and private-label options."
        path="/packaging"
        image="/export/packaging_jars_1777372823568.png"
        keywords={["olive packaging solutions", "pickle packaging for export", "private label olives", "bulk olive packaging", "food service olives"]}
      />
      <SidePageNav leftLabel={t("nav.catalog")} leftHref="/catalog" rightLabel={t("nav.export")} rightHref="/export" />
      {/* 1. Hero */}
      <section
        className="relative w-full bg-[#F4F6EE]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.35)), url('/packaging/olives.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal direction="up" className="mx-auto flex min-h-[300px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-48 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#d0d8b6]">
            {t("packaging.eyebrow")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-white sm:text-5xl">
            {t("packaging.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("packaging.subtitle")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#packaging-formats">
              <GradientButton testId="button-browse-packaging" asLink variant="gradient">{t("common.viewAvailableFormats")}</GradientButton>
            </a>
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-[#1F3D2B]/10 hover:text-white" data-testid="button-packaging-quote">
                {t("common.requestExportQuote")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 2. Image Gallery */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, i) => (
            <Reveal key={image.src} direction="up" delay={Math.min(i * 80, 400)} className="h-full">
              <div className="h-[240px] overflow-hidden rounded-lg bg-neutral-100 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg md:h-[290px] lg:h-[330px]">
                <div className="h-full w-full">
                  <img
                    src={image.src}
                    alt={image.alt || t("packaging.imageAlt") || `Packaging ${i + 1}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-110"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. CANS — light green section, transparent cards */}
      <section id="packaging-formats" className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("packaging.cansTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("packaging.cansBody")}
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {cansPackagingSizes.map((c, index) => (
              <Reveal key={c.label} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <PackagingSizeCard label={c.label} sub={c.sub} image={c.image} imageAlt={c.imageAlt} transparent />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Glass & Plastic Jars */}
      {/* 4. Glass & Plastic Jars */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("packaging.jarsTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("packaging.jarsBody")}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {jarPackagingSizes.map((j, index) => (
              <Reveal key={j.label} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <PackagingSizeCard
                  label={j.label}
                  sub={j.sub}
                  image={j.image}
                  imageAlt={j.imageAlt}
                  transparent
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {/* 5. Flexible Pouches / Dry Pack — light green, transparent cards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("packaging.pouchesTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              {t("packaging.pouchesBody")}
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {pouchPackagingSizes.map((p, index) => (
              <Reveal key={p.label} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <PackagingSizeCard label={p.label} sub={p.sub} image={p.image} imageAlt={p.imageAlt} transparent />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Plastic Containers */}
      <PackagingImageSection
        title={t("packaging.containersTitle")}
        body={t("packaging.containersBody")}
        items={plasticContainerItems}
        translate={t}
      />

      {/* 7. Plastic Barrels */}
      <PackagingImageSection
        title={t("packaging.barrelsTitle")}
        body={t("packaging.barrelsBody")}
        items={plasticBarrelItems}
        translate={t}
        tinted
      />

      {/* 8. CTA */}
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{t("packaging.ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("packaging.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]">
                {t("common.requestQuote")}
              </span>
            </Link>
            <Link href="/contact#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {t("common.contactUs")}
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
