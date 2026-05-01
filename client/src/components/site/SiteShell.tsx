import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function SiteShell({ children }: { children: ReactNode }) {
  const { dir } = useLanguage();
  const [location] = useLocation();

  useEffect(() => {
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
