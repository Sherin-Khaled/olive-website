import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { translations, TranslationKey } from "./translations";

type Lang = "en" | "ar";

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    return (localStorage.getItem("albaraka-lang") as Lang) || "en";
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem("albaraka-lang", lang);
  }, [lang, dir]);

  const value = useMemo<LanguageContextValue>(() => ({
    lang,
    dir,
    setLang: setLangState,
    toggleLang: () => setLangState(prev => (prev === "en" ? "ar" : "en")),
    t: (key: TranslationKey) => translations[key]?.[lang] ?? translations[key]?.en ?? key,
  }), [lang, dir]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
