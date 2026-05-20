import { useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export const SITE_URL = "https://www.albarakaolives.com";
export const DEFAULT_OG_IMAGE = "/catalog/healthy-product-olive-oil.png";

const DEFAULT_KEYWORDS = [
  "Egyptian olives",
  "Egyptian olive exporter",
  "olives exporter Egypt",
  "green olives supplier",
  "black olives supplier",
  "stuffed olives",
  "Kalamata olives",
  "natural black olives",
  "pickled vegetables supplier",
  "pickles exporter Egypt",
  "cold-pressed olive oil",
  "extra virgin olive oil Egypt",
  "private label olives",
  "bulk olives supplier",
  "food service olives",
  "olive packaging solutions",
  "Egyptian food industries",
  "Al Baraka olives",
];

type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>;

type SEOProps = {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  image?: string;
  type?: "website" | "article" | "product";
  noindex?: boolean;
  jsonLd?: JsonLd;
};

function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function setMeta(selector: string, attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    if (hreflang) element.setAttribute("hreflang", hreflang);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Al Baraka",
    url: SITE_URL,
    logo: absoluteUrl("/favicon.png"),
    foundingDate: "2004",
    industry: "Food manufacturing / Olive and pickled vegetable export",
    location: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Sharkia Governorate",
        addressCountry: "EG",
      },
    },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Olives" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Olive oil" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Pickled vegetables" } },
    ],
    areaServed: "International markets",
    sameAs: [
      "https://x.com/olivealbaraka",
      "https://www.instagram.com/albarakaolive?igsh=MXcybnBzb3F4aHdhaQ==",
      "https://www.facebook.com/share/1B5iDVozm2/?mibextid=wwXIfr",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Al Baraka",
    url: SITE_URL,
    description: "Egyptian olives, olive oil, pickled vegetables, packaging, and export solutions.",
    inLanguage: ["en", "ar"],
  };
}

export function productJsonLd({
  name,
  description,
  image,
  category,
}: {
  name: string;
  description: string;
  image: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: absoluteUrl(image),
    brand: {
      "@type": "Brand",
      name: "Al Baraka",
    },
    category,
    countryOfOrigin: {
      "@type": "Country",
      name: "Egypt",
    },
  };
}

export function SEO({
  title,
  description,
  keywords = [],
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}: SEOProps) {
  const [location] = useLocation();
  const { lang } = useLanguage();
  const canonicalPath = path ?? location.split("#")[0] ?? "/";
  const canonicalUrl = absoluteUrl(canonicalPath);
  const imageUrl = absoluteUrl(image);
  const locale = lang === "ar" ? "ar_EG" : "en_US";
  const allKeywords = Array.from(new Set([...keywords, ...DEFAULT_KEYWORDS])).join(", ");

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="keywords"]', "name", "keywords", allKeywords);
    setMeta('meta[name="robots"]', "name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    setLink("canonical", canonicalUrl);
    setLink("alternate", canonicalUrl, "en");
    setLink("alternate", canonicalUrl, "ar");
    setLink("alternate", canonicalUrl, "x-default");

    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:image"]', "property", "og:image", imageUrl);
    setMeta('meta[property="og:type"]', "property", "og:type", type);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMeta('meta[property="og:locale"]', "property", "og:locale", locale);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", imageUrl);

    const scriptId = "json-ld-seo";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [allKeywords, canonicalUrl, description, imageUrl, jsonLd, lang, locale, noindex, title, type]);

  return null;
}
