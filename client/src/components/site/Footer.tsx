import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import type { MouseEvent } from "react";
import { useLocation } from "wouter";
import { Facebook, Instagram, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const quickLinks = [
  { path: "/", key: "nav.home" as const },
  { path: "/products", key: "nav.products" as const },
  { path: "/about", key: "nav.about" as const },
  { path: "/contact", key: "nav.contact" as const },
];

const productLinks = [
  { key: "products.greenTitle", href: "/catalog#green-olives" },
  { key: "products.blackTitle", href: "/catalog#black-olives" },
  { key: "productsItems.olive-oil.title", href: "/catalog#specialties" },
  { key: "productsItems.pickled-veg.title", href: "/catalog#pickled-vegetables" },
];

const COMPANY_LOCATION_URL = "https://maps.app.goo.gl/UY98TWRqUUcj24So8";

const socialLinks = [
  {
    label: "X",
    href: "https://x.com/olivealbaraka",
    icon: "x",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/albarakaolive?igsh=MXcybnBzb3F4aHdhaQ==",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1B5iDVozm2/?mibextid=wwXIfr",
    icon: "facebook",
  },
];

export function Footer() {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  const handleProductLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const [path, hash] = href.split("#");

    if (!hash) {
      return;
    }

    event.preventDefault();

    if (window.location.pathname !== path) {
      setLocation(href);
      return;
    }

    window.history.pushState(null, "", href);
    window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const contactItems = [
    {
      icon: "/figmaAssets/icon-1.svg",
      label: "albarakaolives@yahoo.com",
      href: "mailto:albarakaolives@yahoo.com",
    },
    {
      icon: "/figmaAssets/icon-3.svg",
      label: "+20 1010008002",
      href: "tel:+201010008002",
    },
    {
      icon: "/figmaAssets/icon-4.svg",
      label: t("contact.info.addressFull"),
      href: COMPANY_LOCATION_URL,
      external: true,
      isLocation: true,
    },
  ];

  return (
    <footer className="relative w-full bg-[#4b6610]">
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
                <nav aria-label="Social Media" className="flex flex-wrap items-center gap-4">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex h-6 w-6 items-center justify-center text-gray-200 transition-opacity hover:opacity-80"
                    >
                      {item.icon === "facebook" && <Facebook className="h-5 w-5" />}
                      {item.icon === "instagram" && <Instagram className="h-5 w-5" />}
                      {item.icon === "x" && (
                        <span className="[font-family:'Inter',Helvetica] text-lg font-semibold leading-none">
                          X
                        </span>
                      )}
                    </a>
                  ))}
                </nav>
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
                    <li key={item.key}>
                      <a
                        href={item.href}
                        onClick={(event) => handleProductLinkClick(event, item.href)}
                        className="cursor-pointer [font-family:'Inter',Helvetica] text-base text-gray-200 transition-opacity hover:opacity-80"
                      >
                        {t(item.key)}
                      </a>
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
                      {item.isLocation ? (
                        <MapPin className="mt-1 h-[18px] w-[18px] shrink-0 text-white" aria-hidden="true" />
                      ) : (
                        <img className="mt-1 h-[18px] w-[18px] shrink-0" alt="" aria-hidden="true" src={item.icon} />
                      )}
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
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
            <p className="[font-family:'Inter',Helvetica] text-sm text-gray-200">
              {t("footer.creditPrefix")}{" "}
              <a
                href="https://www.behance.net/SK-sherinkhaled"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#d0d8b6] underline underline-offset-4 decoration-[#d0d8b6] transition-all hover:text-white hover:decoration-white"
              >
                SK
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

