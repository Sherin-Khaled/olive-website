import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationKey } from "@/lib/i18n/translations";

const navItems: { path: string; key: TranslationKey }[] = [
  { path: "/", key: "nav.home" },
  { path: "/products", key: "nav.products" },
  { path: "/catalog", key: "nav.catalog" },
  { path: "/packaging", key: "nav.packaging" },
  { path: "/export", key: "nav.export" },
  { path: "/about", key: "nav.about" },
  { path: "/quality", key: "nav.quality" },
  { path: "/gallery", key: "nav.gallery" },
  { path: "/contact", key: "nav.contact" },
];

export function Header() {
  const [location] = useLocation();
  const { t, lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
      <header className="fixed left-0 top-0 z-50 w-full bg-[#4f6027] shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]">
      <div className="mx-auto flex min-h-16 w-full max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8 lg:px-[79.6px]">
        <Link href="/" data-testid="link-logo">
          <h1 className="cursor-pointer [font-family:'EB_Garamond',Helvetica] text-2xl font-bold leading-8 text-white whitespace-nowrap">
            {t("brand.name")}
          </h1>
        </Link>

        <nav aria-label="Primary" className="hidden items-center lg:flex">
          <ul className="flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => {
              const active = location === item.path;
              return (
                <li key={item.path}>
                  <Link href={item.path} data-testid={`link-nav-${item.key.split(".")[1]}`}>
                    <span
                      className={`cursor-pointer [font-family:'Inter',Helvetica] text-base font-normal leading-6 transition-colors hover:text-[#d0d8b6] ${
                        active ? "text-[#d0d8b6]" : "text-white"
                      }`}
                    >
                      {t(item.key)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLang}
            className="h-9 gap-1.5 px-2.5 text-white hover:bg-white/10 hover:text-white"
            aria-label="Toggle language"
            data-testid="button-lang-toggle"
          >
            <Globe className="h-4 w-4" />
            <span className="text-sm font-semibold">{lang === "en" ? "AR" : "EN"}</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-white hover:bg-white/10 hover:text-white lg:hidden"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-white/10 bg-[#4f6027]" aria-label="Mobile">
          <ul className="mx-auto flex max-w-[1440px] flex-col px-5 py-2 sm:px-8">
            {navItems.map((item) => {
              const active = location === item.path;
              return (
                <li key={item.path}>
                  <Link href={item.path}>
                    <span
                      onClick={() => setOpen(false)}
                      className={`block cursor-pointer py-3 [font-family:'Inter',Helvetica] text-base ${
                        active ? "text-[#d0d8b6]" : "text-white"
                      }`}
                      data-testid={`link-mobilenav-${item.key.split(".")[1]}`}
                    >
                      {t(item.key)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
