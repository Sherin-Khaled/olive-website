import { useLanguage } from "@/lib/i18n/LanguageContext";

type LegalPageProps = {
  type: "privacy" | "terms";
};

export default function LegalPage({ type }: LegalPageProps) {
  const { t } = useLanguage();
  const titleKey = type === "privacy" ? "legal.privacyTitle" : "legal.termsTitle";
  const bodyKey = type === "privacy" ? "legal.privacyBody" : "legal.termsBody";

  return (
    <section className="w-full bg-white px-4 py-40 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[960px] text-center">
        <h1 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-neutral-900 sm:text-5xl">
          {t(titleKey)}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl [font-family:'Inter',Helvetica] text-sm leading-6 text-neutral-600">
          {t(bodyKey)}
        </p>
      </div>
    </section>
  );
}
