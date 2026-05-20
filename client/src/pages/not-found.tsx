import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <>
      <SEO
        title="Page Not Found | Al Baraka"
        description="The page you are looking for could not be found. Visit Al Baraka to explore Egyptian olives, olive oil, pickled vegetables, and export solutions."
        path="/404"
        noindex
      />
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">{t("notFound.title")}</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            {t("notFound.body")}
          </p>
        </CardContent>
      </Card>
      </div>
    </>
  );
}
