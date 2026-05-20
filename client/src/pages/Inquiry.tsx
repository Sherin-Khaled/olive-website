import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { ClipboardList, Trash2 } from "lucide-react";
import { SolidButton } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useInquiry } from "@/lib/InquiryContext";
import { catalogBlack, catalogGreen, catalogPickled, catalogPremium } from "@/lib/productData";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

const allCatalogProducts = [
  ...catalogGreen,
  ...catalogBlack,
  ...catalogPremium,
  ...catalogPickled,
];

const INQUIRY_WHATSAPP_NUMBER = "201010008002";

const legacyProductIds: Record<string, string> = {
  "pitted-green-olives": "pitted-green",
  "sliced-black-olives": "sliced-black",
  "whole-green-olives": "whole-green",
  "sliced-green-olives": "sliced-green",
  "whole-black-olives": "whole-black",
  "pitted-black-olives": "pitted-black",
};

function normalizeProductId(id: string) {
  return legacyProductIds[id] ?? id;
}

function productKeywords(title: string) {
  const words = title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return words.filter(word => !["olives", "olive", "pickled", "whole", "pitted", "sliced"].includes(word));
}

export default function Inquiry() {
  const { t } = useLanguage();
  const { items, itemCount, addItem, removeItem, clearItems, hasItem } = useInquiry();
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const getTranslation = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const resolveProduct = (item: { id: string; title: string; note?: string }) => {
    const id = normalizeProductId(item.id);
    const sourceProduct = allCatalogProducts.find(product => product.id === id);
    const fallbackTitle = item.title.startsWith("productsItems.") ? sourceProduct?.title ?? item.id : item.title;
    const fallbackDescription =
      item.note && !item.note.startsWith("productsItems.")
        ? item.note
        : sourceProduct?.note ?? "";

    return {
      id,
      title: getTranslation(`productsItems.${id}.title`, fallbackTitle),
      description: getTranslation(`productsItems.${id}.description`, fallbackDescription),
    };
  };

  const selectedKeywords = items.flatMap(item => productKeywords(resolveProduct(item).title));
  const relatedProducts = allCatalogProducts
    .filter(product => !hasItem(product.id))
    .map(product => {
      const keywords = productKeywords(product.title);
      const score = keywords.filter(keyword => selectedKeywords.includes(keyword)).length;
      return { ...product, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const customer = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      country: String(formData.get("country") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const selectedProducts = items.map(item => {
      const details = item as typeof item & { quantity?: string | number; notes?: string };
      const resolvedProduct = resolveProduct(item);
      return {
        id: resolvedProduct.id,
        title: resolvedProduct.title,
        quantity: details.quantity ?? t("inquiry.whatsapp.notSpecified"),
        notes: details.notes ?? resolvedProduct.description,
      };
    });
    const payload = {
      customer,
      selectedProducts,
      message: customer.message,
    };
    const whatsappMessage = [
      t("inquiry.whatsapp.productInquiryRequest"),
      "",
      `${t("inquiry.whatsapp.name")}: ${customer.name}`,
      `${t("inquiry.whatsapp.email")}: ${customer.email}`,
      `${t("inquiry.whatsapp.company")}: ${customer.company || t("inquiry.whatsapp.notSpecified")}`,
      `${t("inquiry.whatsapp.country")}: ${customer.country || t("inquiry.whatsapp.notSpecified")}`,
      "",
      `${t("inquiry.whatsapp.selectedProducts")}:`,
      ...selectedProducts.map(
        product => `- ${product.title} | ${t("inquiry.whatsapp.quantity")}: ${product.quantity} | ${t("inquiry.whatsapp.notes")}: ${product.notes || t("inquiry.whatsapp.none")}`
      ),
      "",
      `${t("inquiry.whatsapp.messageRequirements")}:`,
      customer.message,
    ].join("\n");

    console.info("Inquiry payload", payload);
    window.open(
      `https://wa.me/${INQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  }

  return (
    <>
      <SEO
        title="Inquiry List | Request a Quote from Al Baraka"
        description="Review your selected olive, olive oil, and pickled vegetable products and send an inquiry to Al Baraka’s export team."
        path="/inquiry"
        image="/catalog/healthy-product-olive-oil.png"
        keywords={["olive export quote", "request olive quote", "olive oil inquiry", "pickled vegetable inquiry", "Al Baraka export team"]}
      />
      <SidePageNav leftLabel={t("nav.catalog")} leftHref="/catalog" rightLabel={t("nav.contact")} rightHref="/contact" />

      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.55), rgba(20,40,20,0.55)), url('/catalog/pattern_png_1777237446894.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[320px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-32 text-center text-white">
          <Reveal direction="up">
            <div>
              <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[3px] text-[#D0D8B6]">
                {t("inquiry.eyebrow")}
              </p>
              <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-tight sm:text-5xl">
                {t("inquiry.title")}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85 sm:text-base">
                {t("inquiry.lead")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[960px]">
  <Reveal direction="up">
  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
        {t("inquiry.selectedEyebrow")}
      </p>
      <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
        {itemCount} {itemCount === 1 ? t("inquiry.itemSingular") : t("inquiry.itemsPlural")} {t("inquiry.selected")}
      </h2>
    </div>

    {itemCount > 0 && (
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={clearItems}
          className="inline-flex items-center justify-center rounded-md border border-[#1F3D2B] px-4 py-2 [font-family:'Inter',Helvetica] text-sm font-medium text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B] hover:text-white"
        >
          {t("inquiry.clearInquiry")}
        </button>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setShowForm(true);
              window.setTimeout(() => {
                document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 100);
            }}
            className="inline-flex items-center justify-center rounded-md border border-white/40 bg-[#1f3d2b] px-5 py-2.5 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-colors hover:bg-[#172e20]"
          >
            {t("inquiry.submitInquiry")}
          </button>
        )}
      </div>
    )}
  </div>
  </Reveal>

  {itemCount === 0 ? (
    <Reveal direction="up" delay={180}>
    <div className="mt-12 text-center">
      <ClipboardList className="mx-auto h-10 w-10 text-[#4f6027]" />
      <h3 className="mt-4 [font-family:'Inter',Helvetica] text-lg font-semibold text-neutral-900">
        {t("inquiry.emptyTitle")}
      </h3>
      <p className="mx-auto mt-2 max-w-md [font-family:'Inter',Helvetica] text-sm text-neutral-600">
        {t("inquiry.emptyLead")}
      </p>
      <Link href="/catalog">
        <SolidButton asLink className="mt-5">
          {t("inquiry.browseCatalog")}
        </SolidButton>
      </Link>
    </div>
    </Reveal>
  ) : (
    <>
      <div className="mt-10 space-y-4">
        {items.map((item, index) => {
          const resolvedProduct = resolveProduct(item);
          return (
          <Reveal key={item.id} direction="up" delay={Math.min(index * 80, 400)}>
          <article
            className="grid grid-cols-[88px_1fr_auto] items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#F4F6EE] p-2">
              {item.image ? (
                <img src={item.image} alt={resolvedProduct.title} className="max-h-full max-w-full object-contain" />
              ) : (
                <ClipboardList className="h-8 w-8 text-[#4f6027]" />
              )}
            </div>

            <div>
              <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">
                {resolvedProduct.title}
              </h3>
              {resolvedProduct.description && (
                <p className="mt-1 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
                  {resolvedProduct.description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#1F3D2B] transition-colors hover:bg-[#F4F6EE]"
              aria-label={`Remove ${resolvedProduct.title} from inquiry`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </article>
          </Reveal>
        )})}
      </div>

      {!showForm && (
        <Reveal direction="up" delay={180}>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setShowForm(true);
              window.setTimeout(() => {
                document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 100);
            }}
            className="inline-flex w-full items-center justify-center rounded-md bg-[#1F3D2B] px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(31,61,43,0.65)] transition-all hover:scale-[1.01] hover:bg-[#172e20] sm:w-auto"
          >
            {t("inquiry.submitInquiry")}
          </button>
        </div>
        </Reveal>
      )}

      {showForm && (
        <form
          id="inquiry-form"
          onSubmit={handleSubmit}
          className="mt-8 scroll-mt-24 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-wider text-[#4f6027]">
            {t("inquiry.formTitle")}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required name="name" placeholder={t("contact.form.name")} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" />
            <input required name="email" type="email" placeholder={t("contact.form.email")} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" />
            <input name="company" placeholder={t("contact.form.company")} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" />
            <input name="country" placeholder={t("contact.form.country")} className="rounded-md border border-neutral-300 px-3 py-2 text-sm" />
          </div>

          <textarea
            required
            name="message"
            rows={4}
            placeholder={t("contact.form.message")}
            className="mt-4 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm"
          />

          <button
            type="submit"
            className="mt-5 w-full rounded-md bg-[#1F3D2B] py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-all hover:scale-[1.01] hover:bg-[#172e20]"
          >
            {submitted ? t("inquiry.inquiryPrepared") : t("contact.form.submit")}
          </button>
        </form>
      )}
    </>
  )}
</div>
      </section>

      {itemCount > 0 && (
        <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1248px]">
            <Reveal direction="up">
            <div className="text-center">
              <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            {t("product.related.title")}
              </p>
              <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
                {t("inquiry.relatedTitle")}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
                {t("inquiry.relatedLead")}
              </p>
            </div>
            </Reveal>

            {relatedProducts.length > 0 && (
              <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((product, index) => {
                  const id = product.id;
                  const title = t(`productsItems.${product.id}.title`);
                  const note = t(`productsItems.${product.id}.description`);
                  return (
                    <Reveal key={product.id} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                    <article
                      className="h-full overflow-hidden rounded-xl  bg-transparent text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex h-40 items-center justify-center p-4">
                        <img src={product.image} alt={title} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="px-4 pb-5">
                        <h3 className="[font-family:'EB_Garamond',Helvetica] text-lg font-medium text-neutral-900">
                          {title}
                        </h3>
                        <p className="mt-1 [font-family:'Inter',Helvetica] text-xs text-neutral-500">{note}</p>
                        <button
                          type="button"
                          onClick={() => addItem({ id, title, note, image: product.image })}
                          className="mt-4 w-full rounded-md bg-[#1F3D2B] py-2 [font-family:'Inter',Helvetica] text-sm font-medium text-white transition-all hover:scale-[1.02] hover:bg-[#172e20]"
                        >
                          {t("common.addToInquiry")}
                        </button>
                      </div>
                    </article>
                    </Reveal>
                  );
                })}
              </div>
            )}

            <Reveal direction="up" delay={180}>
            <div className="mt-8 text-center">
              <Link href="/catalog">
                <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#1F3D2B] bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B] hover:text-white">
                  {t("inquiry.addMore")}
                </span>
              </Link>
            </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
