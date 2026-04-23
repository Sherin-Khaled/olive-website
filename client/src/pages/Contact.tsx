import { useState } from "react";
import { PageHero } from "@/components/shared/PageHero";
import { MotionFadeIn } from "@/components/shared/MotionFadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Contact() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", country: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", company: "", country: "", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        minHeight="min-h-[360px]"
      />

      <section className="w-full px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Contact info */}
          <MotionFadeIn className="flex flex-col gap-6">
            <h3 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-950">
              {lang === "ar" ? "تواصل معنا" : "Reach us directly"}
            </h3>
            {[
              { icon: Mail, label: "info@albaraka-olives.com", href: "mailto:info@albaraka-olives.com" },
              { icon: Phone, label: "+20 123 456 7890", href: "tel:+201234567890" },
              { icon: MapPin, label: lang === "ar" ? "الإسكندرية، مصر" : "Alexandria, Egypt", href: "#" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-start gap-4 rounded-xl border border-transparent p-3 transition-all hover:border-[#4f6027]/20 hover:bg-[#f4f6ee]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4f6027] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-base text-[#364153]">{label}</span>
              </a>
            ))}
            <Card className="mt-4 overflow-hidden rounded-2xl border-0 bg-[#f4f6ee] shadow-none">
              <CardContent className="flex aspect-square items-center justify-center p-0">
                <img
                  src="/figmaAssets/productshero.png"
                  alt="Our facility"
                  className="h-full w-full object-cover"
                />
              </CardContent>
            </Card>
          </MotionFadeIn>

          {/* Form */}
          <MotionFadeIn delay={0.1}>
            <Card className="rounded-2xl border-0 bg-white shadow-[0px_8px_24px_-8px_rgba(79,96,39,0.15)]">
              <CardContent className="p-6 sm:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                    <CheckCircle2 className="h-14 w-14 text-[#4f6027]" />
                    <p className="[font-family:'EB_Garamond',Helvetica] text-2xl text-neutral-950">
                      {t("contact.form.success")}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="name">{t("contact.form.name")}</Label>
                        <Input
                          id="name"
                          required
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          data-testid="input-contact-name"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="email">{t("contact.form.email")}</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          data-testid="input-contact-email"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="company">{t("contact.form.company")}</Label>
                        <Input
                          id="company"
                          value={form.company}
                          onChange={e => setForm({ ...form, company: e.target.value })}
                          data-testid="input-contact-company"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="country">{t("contact.form.country")}</Label>
                        <Input
                          id="country"
                          value={form.country}
                          onChange={e => setForm({ ...form, country: e.target.value })}
                          data-testid="input-contact-country"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="message">{t("contact.form.message")}</Label>
                      <Textarea
                        id="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        data-testid="input-contact-message"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 text-base font-medium text-white transition-transform hover:scale-[1.01] hover:bg-[#183121]"
                      data-testid="button-contact-submit"
                    >
                      {t("contact.form.submit")}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </MotionFadeIn>
        </div>
      </section>
    </>
  );
}
