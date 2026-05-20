import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import en from "@/locales/en.json";
import ar from "@/locales/ar.json";

type Lang = "en" | "ar";

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getByPath(obj: any, path: string) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] != null ? acc[part] : undefined), obj);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en" as Lang;
    return (localStorage.getItem("albaraka-lang") as Lang) || "en";
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem("albaraka-lang", lang);
  }, [lang, dir]);

  const locales = { en, ar } as const;

  const value = useMemo<LanguageContextValue>(() => ({
    lang,
    dir,
    setLang: setLangState,
    toggleLang: () => setLangState(prev => (prev === "en" ? "ar" : "en")),
    t: (key: string) => {
      const cur = getByPath(locales[lang], key);
      if (typeof cur === "string") return cur;
      const fallback = getByPath(locales["en"], key);
      if (typeof fallback === "string") return fallback;
      return key;
    },
  }), [lang, dir]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
