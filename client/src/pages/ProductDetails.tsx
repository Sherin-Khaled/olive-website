import { Link, useRoute } from "wouter";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { Carousel } from "@/components/shared/Carousel";
import {
  catalogGreen,
  catalogBlack,
  catalogPremium,
  catalogPickled,
  fullCatalog,
  productDetails,
} from "@/lib/productData";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO, productJsonLd } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

export default function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const id = params?.id ?? "";
  const { t } = useLanguage();

  const allCatalog = [...catalogGreen, ...catalogBlack, ...catalogPremium, ...catalogPickled, ...fullCatalog];

  const product = allCatalog.find((p) => p.id === id) || null;

  const related = product
    ? allCatalog.filter((p) => p.id !== product.id).map((p) => ({ id: p.id, title: t(`productsItems.${p.id}.title`), description: t(`productsItems.${p.id}.description`), image: p.image }))
    : [];

  function detectCategory(prod: any) {
    if (catalogGreen.find((p) => p.id === prod.id)) return "Green Olives";
    if (catalogBlack.find((p) => p.id === prod.id)) return "Black Olives";
    if (catalogPremium.find((p) => p.id === prod.id)) return "Premium Olives";
    if (catalogPickled.find((p) => p.id === prod.id)) return "Pickled Vegetables";
    const title = (prod.title || "").toLowerCase();
    if (title.includes("pickled") || title.includes("pickled") || title.includes("pickle")) return "Pickled Vegetables";
    if (title.includes("kalamata")) return "Premium Olives";
    if (title.includes("olive")) {
      if (title.includes("green")) return "Green Olives";
      if (title.includes("black")) return "Black Olives";
      return "Olives";
    }
    return "Products";
  }

  function detectPresentation(title = "") {
    const t = title.toLowerCase();
    if (t.includes("pitted") || t.includes("pitted")) return "Pitted";
    if (t.includes("sliced")) return "Sliced";
    if (t.includes("whole")) return "Whole";
    if (t.includes("stuffed")) return "Stuffed";
    return "Standard";
  }

  function detectVariety(title = "") {
    const t = title.toLowerCase();
    if (t.includes("kalamata")) return "Kalamata";
    if (t.includes("manzanilla") || t.includes("manzanilla")) return "Manzanilla";
    if (t.includes("green")) return "Green";
    if (t.includes("black")) return "Black";
    if (t.includes("jalapeño") || t.includes("jalapeno")) return "Jalapeño";
    return "Mixed";
  }

  const detailFromMap = (product && productDetails[product.id]) || null;
  const isOliveOil = product?.id === "olive-oil";

  const categoryId = detailFromMap?.category.toLowerCase().includes("black")
    ? "black"
    : detailFromMap?.category.toLowerCase().includes("pickle")
    ? "pickles"
    : detailFromMap?.category.toLowerCase().includes("premium")
    ? "premium"
    : "green";
  const presentationId = (detailFromMap ? detailFromMap.presentation : product ? detectPresentation(product.title || "") : "standard").toLowerCase();
  const rawVariety = (detailFromMap ? detailFromMap.variety : product ? detectVariety(product.title || "") : "mixed").toLowerCase();
  const varietyId = rawVariety.includes("jalape") ? "jalapeno" : rawVariety.replace(/ñ/g, "n");
  const colorId = (detailFromMap ? detailFromMap.color : categoryId === "green" ? "Green" : categoryId === "black" ? "Black" : "Varied").toLowerCase();
  const ingredientsKey = categoryId === "pickles" ? "product.detail.ingredients.pickles" : categoryId === "black" ? "product.detail.ingredients.black" : "product.detail.ingredients.green";
  const detailsKey = `product.detail.details.${presentationId}`;
  const displayVarietyId = varietyId.replace(/\s+/g, "-");
  const displayColorId = colorId.replace(/\s+/g, "-");
  const processingTypeText = isOliveOil ? t("product.detail.oliveOil.processingType") : t("product.detail.processingType");
  const servingDescriptionText = isOliveOil ? t("product.detail.oliveOil.servingDescription") : t("product.labels.servingBody");
  const ingredientsText = isOliveOil ? t("product.detail.oliveOil.ingredients") : t(ingredientsKey);
  const detailsText = isOliveOil ? t("product.detail.oliveOil.details") : t(detailsKey);
  const storageText = isOliveOil ? t("product.detail.oliveOil.storage") : t("product.detail.storage");
  const productCategoryText = isOliveOil ? t("product.detail.oliveOil.productCategory") : detailFromMap?.productCategory ?? "1";
  const categoryText = isOliveOil ? t("product.detail.oliveOil.category") : t(`product.categories.${categoryId}`);
  const productName = product ? t(`productsItems.${product.id}.title`) : id;
  const productDescription = product
    ? `Learn more about ${productName} from Al Baraka, including ingredients, product details, serving suggestions, storage information, and export options.`
    : "Learn more about Al Baraka Egyptian olives, olive oil, pickled vegetables, and export options.";
  const nutrition = detailFromMap
    ? detailFromMap.nutrition
    : categoryId === "pickles"
    ? { energy: "75 kJ / 18 kcal", fat: "0.2 g", saturatedFat: "0 g", carbohydrates: "3.0 g", sugars: "1.0 g", protein: "0.8 g", salt: "2.5 g" }
    : { energy: "707 kJ / 172 kcal", fat: "18 g", saturatedFat: "3.0 g", carbohydrates: "0 g", sugars: "0 g", protein: "1.0 g", salt: "3.0 g" };
  if (!product) {
    return (
      <>
        <SEO
          title="Product Not Found | Al Baraka"
          description="The product you are looking for could not be found. Explore Al Baraka Egyptian olives, olive oil, pickled vegetables, and export options."
          path={`/product/${id}`}
          noindex
        />
        <SidePageNav leftLabel={t("nav.catalog")} leftHref="/catalog" rightLabel={t("nav.contact")} rightHref="/contact" />
        <main className="w-full px-6 py-24">
          <Reveal direction="up">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium">{t("common.viewDetails")}</h2>
            <p className="mt-4 text-sm text-neutral-600">{t("productsItems." + id + ".description") || t("common.viewDetails")}</p>
          </div>
          </Reveal>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO
        title={`${productName} | Al Baraka Egyptian Olives & Food Products`}
        description={productDescription}
        path={`/product/${product.id}`}
        image={product.image}
        type="product"
        keywords={[productName, categoryText, "Egyptian olives", "Al Baraka olives", "olive export options"]}
        jsonLd={productJsonLd({
          name: productName,
          description: productDescription,
          image: product.image,
          category: categoryText,
        })}
      />
      <SidePageNav leftLabel={t("nav.catalog")} leftHref="/catalog" rightLabel={t("nav.contact")} rightHref="/contact" />

      {/* Hero / Product header */}
      <main className="w-full">
        <section
          className="w-full"
          style={{ backgroundColor: "#4b6610" }}
        >
          <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 gap-8 px-6 py-24 text-white sm:grid-cols-3">
            {/* Left info */}
            <Reveal
              as="div"
              key={`${product.id}-left-info`}
              direction="left"
              className="order-2 sm:order-1"
            >
              <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-white/80">{categoryText}</p>
              <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight">{t("productsItems." + product.id + ".title")}</h1>
              <p className="mt-4 [font-family:'Inter',Helvetica] text-sm text-white/90">{processingTypeText}</p>

              <div className="mt-8 text-sm text-white/90">
                <p className="font-semibold">{t("product.labels.variety")}</p>
                <p className="mt-1">{t(`product.varieties.${displayVarietyId}`)}</p>
                <p className="mt-3 font-semibold">{t("product.labels.origin")} <span className="font-normal">{t("product.origins.egypt")}</span></p>
                <p className="mt-2 font-semibold">{t("product.labels.color")} <span className="font-normal">{t(`product.colors.${displayColorId}`)}</span></p>
                <p className="mt-2 font-semibold">{t("product.labels.presentation")} <span className="font-normal">{t(`product.presentations.${presentationId}`)}</span></p>
                <p className="mt-2 font-semibold">{t("product.labels.category")} <span className="font-normal">{productCategoryText}</span></p>
              </div>

              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="uppercase text-sm font-semibold">{t("product.labels.servingTitle")}</p>
                <p className="mt-2 text-sm text-white/90">{servingDescriptionText}</p>
                <Link href="/catalog"><span className="mt-3 inline-block text-sm text-white/90 underline">{t("common.viewAvailableFormats")}</span></Link>
              </div>
            </Reveal>

            {/* Center image */}
            <Reveal
              as="div"
              key={`${product.id}-image`}
              direction="up"
              delay={120}
              className="order-1 flex items-center justify-center sm:order-2"
            >
              <img src={product.image} alt={t(`productsItems.${product.id}.title`)} className="h-[260px] w-auto object-contain" />
            </Reveal>

            {/* Right details */}
            <Reveal
              as="div"
              key={`${product.id}-right-details`}
              direction="right"
              delay={180}
              className="order-3"
            >
            <aside>
                <div className="pl-6 sm:pl-10">
                  <div className="border-l border-white/30 pl-6">
                    <h3 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium">{t("product.sections.ingredients")}</h3>
                    <p className="mt-3 text-sm text-white/90">{ingredientsText}</p>

                    <h4 className="mt-6 [font-family:'EB_Garamond',Helvetica] text-xl font-medium">{t("product.sections.allergens")}</h4>
                    <p className="mt-2 text-sm text-white/90">{t("product.detail.allergens")}</p>

                    <h4 className="mt-6 [font-family:'EB_Garamond',Helvetica] text-xl font-medium">{t("product.sections.details")}</h4>
                    <p className="mt-2 text-sm text-white/90">{detailsText}</p>

                    <h4 className="mt-6 [font-family:'EB_Garamond',Helvetica] text-xl font-medium">{t("product.sections.nutrition")}</h4>
                    <ul className="mt-3 text-sm text-white/90">
                      <>
                        <li>{t("product.nutrition.energy")}: {nutrition.energy}</li>
                        <li>{t("product.nutrition.fat")}: {nutrition.fat} {nutrition.saturatedFat ? `(${t("product.nutrition.ofWhichSaturated")} ${nutrition.saturatedFat})` : ""}</li>
                        <li>{t("product.nutrition.carbohydrates")}: {nutrition.carbohydrates} {nutrition.sugars ? `(${t("product.nutrition.ofWhichSugars")} ${nutrition.sugars})` : ""}</li>
                        <li>{t("product.nutrition.protein")}: {nutrition.protein}</li>
                        <li>{t("product.nutrition.salt")}: {nutrition.salt}</li>
                      </>
                    </ul>

                    <h4 className="mt-6 [font-family:'EB_Garamond',Helvetica] text-xl font-medium">{t("product.sections.storage")}</h4>
                    <p className="mt-2 text-sm text-white/90">{storageText}</p>
                  </div>
                </div>
            </aside>
            </Reveal>
          </div>
        </section>

        {/* Related products - same style as catalog (carousel) */}
        <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1248px]">
            <Reveal direction="up">
            <div className="text-center">
              <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
                {t("product.related.eyebrow")}
              </p>
              <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">{t("product.related.title")}</h2>
              <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">{t("product.related.lead")}</p>
            </div>
            </Reveal>

            <div className="mt-10">
              <Carousel items={related} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
