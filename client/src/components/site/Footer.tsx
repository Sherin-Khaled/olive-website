import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const quickLinks = [
  { path: "/", key: "nav.home" as const },
  { path: "/products", key: "nav.products" as const },
  { path: "/about", key: "nav.about" as const },
  { path: "/contact", key: "nav.contact" as const },
];

const productLinks = [
  { en: "Green Olives", ar: "زيتون أخضر" },
  { en: "Black Olives", ar: "زيتون أسود" },
  { en: "Olive Oil", ar: "زيت زيتون" },
  { en: "Pickled Vegetables", ar: "خضروات مخللة" },
];

export function Footer() {
  const { t, lang } = useLanguage();

  const contactItems = [
    {
      icon: "/figmaAssets/icon-1.svg",
      label: "info@albaraka-olives.com",
      href: "mailto:info@albaraka-olives.com",
    },
    {
      icon: "/figmaAssets/icon-3.svg",
      label: "+20 123 456 7890",
      href: "tel:+201234567890",
    },
  ];

  return (
    <footer className="relative w-full bg-[#4f6027]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 pt-12 pb-0 sm:px-10 lg:px-[79.6px]">
        <Card className="border-0 bg-transparent shadow-none rounded-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <section className="flex max-w-56 flex-col items-start gap-4">
                <h2 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium leading-8 text-white">
                  {t("brand.name")}
                </h2>
                <p className="[font-family:'Inter',Helvetica] text-base font-normal leading-6 text-gray-200">
                  {t("footer.tagline")}
                </p>
                <img className="h-5 w-full" alt="" src="/figmaAssets/container-3.svg" />
              </section>

              <nav aria-label="Quick Links" className="flex max-w-56 flex-col items-start gap-4">
                <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium leading-7 text-white">
                  {t("footer.quickLinks")}
                </h3>
                <ul className="flex flex-col items-start gap-2">
                  {quickLinks.map((item) => (
                    <li key={item.path}>
                      <Link href={item.path}>
                        <span
                          className="cursor-pointer [font-family:'Inter',Helvetica] text-base text-gray-200 transition-opacity hover:opacity-80"
                          data-testid={`link-footer-${item.key.split(".")[1]}`}
                        >
                          {t(item.key)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Our Products" className="flex max-w-56 flex-col items-start gap-4">
                <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium leading-7 text-white">
                  {t("footer.ourProducts")}
                </h3>
                <ul className="flex flex-col items-start gap-2">
                  {productLinks.map((item) => (
                    <li key={item.en}>
                      <Link href="/catalog">
                        <span className="cursor-pointer [font-family:'Inter',Helvetica] text-base text-gray-200 transition-opacity hover:opacity-80">
                          {item[lang]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <address className="not-italic flex max-w-56 flex-col items-start gap-4">
                <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium leading-7 text-white">
                  {t("footer.contact")}
                </h3>
                <ul className="flex flex-col items-start gap-3">
                  {contactItems.map((item) => (
                    <li key={item.label} className="flex items-start gap-2">
                      <img className="mt-1 h-[18px] w-[18px] shrink-0" alt="" aria-hidden="true" src={item.icon} />
                      <a
                        href={item.href}
                        className="[font-family:'Inter',Helvetica] text-base text-gray-200 transition-opacity hover:opacity-80"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </address>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col pt-[32.8px]">
          <Separator className="bg-[#ffffff33]" />
          <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="[font-family:'Inter',Helvetica] text-sm text-gray-200">{t("footer.rights")}</p>
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-6">
              <button type="button" className="[font-family:'Inter',Helvetica] text-sm text-gray-200 hover:opacity-80">
                {t("footer.privacy")}
              </button>
              <button type="button" className="[font-family:'Inter',Helvetica] text-sm text-gray-200 hover:opacity-80">
                {t("footer.terms")}
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
