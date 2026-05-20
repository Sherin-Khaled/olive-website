import { ReactNode, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function SiteShell({ children }: { children: ReactNode }) {
  const { dir } = useLanguage();
  const [location] = useLocation();
  const didMount = useRef(false);

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }

    const hash = window.location.hash;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const scrollTimer = window.setTimeout(() => {
        const element = document.getElementById(id);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);

      return () => window.clearTimeout(scrollTimer);
    }

    if (!location.includes("#")) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    const [, hashFromLocation] = location.split("#");
    if (hashFromLocation) {
      const id = decodeURIComponent(hashFromLocation);
      const scrollTimer = window.setTimeout(() => {
        const element = document.getElementById(id);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);

      return () => window.clearTimeout(scrollTimer);
    }

    if (location.endsWith("#")) {
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  return (
    <div dir={dir} className="flex min-h-screen w-full flex-col bg-white text-brandtextprimary">
      <Header />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
}
