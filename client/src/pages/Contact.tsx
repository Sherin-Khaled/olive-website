import { FormEvent, useState } from "react";
import { MessageCircle, Mail, Phone, Building2, MapPin, Clock, Check } from "lucide-react";
import { ContactOptionCard, ContactInfoCard, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SEO } from "@/components/shared/SEO";
import { Reveal } from "@/components/shared/Reveal";

const COMPANY_LOCATION_URL = "https://maps.app.goo.gl/UY98TWRqUUcj24So8";
const COMPANY_WHATSAPP_NUMBER = "201010008002";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const customer = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      quantity: String(formData.get("quantity") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };
    const whatsappMessage = [
      t("contact.form.whatsappTitle"),
      "",
      `${t("contact.form.nameLabel")}: ${customer.name}`,
      `${t("contact.form.emailLabel")}: ${customer.email}`,
      `${t("contact.form.phoneLabel")}: ${customer.phone}`,
      `${t("contact.form.quantityLabel")}: ${customer.quantity}`,
      "",
      `${t("contact.form.messageLabel")}:`,
      customer.message,
    ].join("\n");

    window.open(
      `https://wa.me/${COMPANY_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  }

  return (
    <>
      <SEO
        title="Contact Al Baraka | Request Olive Export Quote"
        description="Contact Al Baraka to request export pricing, product details, packaging options, or private-label olive and pickle supply information."
        path="/contact"
        image="/contact/nadine-marfurt-DyEdTr9eqPo-unsplash_1777644828270.jpg"
        keywords={["request olive export quote", "olive supplier Egypt contact", "private label olive supplier", "pickled vegetables supplier", "Al Baraka olives"]}
      />
      <SidePageNav leftLabel={t("nav.export")} leftHref="/export" rightLabel={t("nav.home")} rightHref="/" />
      {/* 1. Hero */}
      <section
        className="relative w-full bg-[#F4F6EE]"
        style={{
          backgroundImage: `linear-gradient(rgba(244,246,238,0.8), rgba(244,246,238,0.8)), url('/contact/nadine-marfurt-DyEdTr9eqPo-unsplash_1777644828270.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal direction="up" className="mx-auto flex min-h-[260px] w-full max-w-[1248px] flex-col items-center justify-center px-6 pt-40 pb-40 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            {t("contact.eyebrow")}
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-[#4f6027] sm:text-5xl">
            {t("contact.title")}
          </h1>
          <p className="mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
            {t("contact.lead")}
          </p>
        </Reveal>
      </section>

      {/* 2. Quick Contact Options */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("contact.quickTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("contact.quickLead")}
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { icon: <MessageCircle className="h-5 w-5" />, key: "whatsapp", value: "+20 1010008002", href: "https://wa.me/201010008002" },
              { icon: <Mail className="h-5 w-5" />, key: "email", value: "albarakaolives@yahoo.com", href: "mailto:albarakaolives@yahoo.com" },
              { icon: <Phone className="h-5 w-5" />, key: "phone", value: "+20 1010008002", href: "tel:+201010008002" },
            ].map((item, index) => (
              <Reveal key={item.key} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <ContactOptionCard
                  icon={item.icon}
                  title={t(`contact.options.${item.key}.title`)}
                  description={t(`contact.options.${item.key}.desc`)}
                  value={item.value}
                  cta={t(`contact.options.${item.key}.cta`)}
                  href={item.href}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Send Us a Message */}
      <section id="contact-form" className="scroll-mt-24 w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal direction="left">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("contact.sendTitle")}
            </h2>
            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("contact.sendLead")}
            </p>
            <ul className="mt-6 space-y-3">
              {[
                t("contact.bullets.fastResponse"),
                t("contact.bullets.customQuotes"),
                t("contact.bullets.expertGuidance"),
                t("contact.bullets.flexiblePackaging"),
              ].map(item => (
                <li key={item} className="flex items-center gap-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                    style={{ background: BRAND_GRADIENT }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <div>
            <form
              onSubmit={handleSubmit}
              className="rounded-xl bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg sm:p-8"
              data-testid="form-contact"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">{t("contact.form.nameLabel")}</label>
                  <input required name="name" className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder={t("contact.form.namePlaceholder")} data-testid="input-name" />
                </div>
                <div>
                  <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">{t("contact.form.emailLabel")}</label>
                  <input required name="email" type="email" className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder={t("contact.form.emailPlaceholder")} data-testid="input-email" />
                </div>
                <div>
                  <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">{t("contact.form.phoneLabel")}</label>
                  <input required name="phone" type="tel" className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder={t("contact.form.phonePlaceholder")} data-testid="input-phone" />
                </div>
                <div>
                  <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">{t("contact.form.quantityLabel")}</label>
                  <input required name="quantity" className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder={t("contact.form.quantityPlaceholder")} data-testid="input-quantity" />
                </div>
              </div>
              <div className="mt-4">
                <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">{t("contact.form.messageLabel")}</label>
                <textarea required name="message" rows={5} className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder={t("contact.form.messagePlaceholder")} data-testid="input-message" />
              </div>
              <button
                type="submit"
                className="mt-5 w-full rounded-md bg-[#1F3D2B] py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-all hover:scale-[1.01] hover:bg-[#172e20]"
                data-testid="button-send-message"
              >
                {submitted ? t("contact.form.sent") : t("contact.form.send")}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 4. Business Information */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <Reveal direction="up" className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              {t("contact.businessTitle")}
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              {t("contact.businessLead")}
            </p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
            {[
              { icon: <Building2 className="h-5 w-5" />, title: t("contact.info.companyTitle"), lines: [t("brand.name"), t("contact.info.companySubtitle")] },
              { icon: <MapPin className="h-5 w-5" />, title: t("contact.info.addressTitle"), lines: [t("contact.info.addressLine1"), t("contact.info.addressLine2"), t("contact.info.postal")], href: COMPANY_LOCATION_URL },
              { icon: <Clock className="h-5 w-5" />, title: t("contact.info.hoursTitle"), lines: [t("contact.info.hoursDays"), t("contact.info.hoursTime"), t("contact.info.closed")] },
            ].map((item, index) => (
              <Reveal key={item.title} direction="up" delay={Math.min(index * 80, 400)} className="h-full">
                <ContactInfoCard icon={item.icon} title={item.title} lines={item.lines} href={item.href} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <Reveal direction="up" className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">{t("contact.ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            {t("contact.ctaBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact-form">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#1F3D2B] transition-transform hover:scale-[1.02]">
                {t("common.requestQuote")}
              </span>
            </a>
            <a href="https://wa.me/201010008002" target="_blank" rel="noopener noreferrer">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {t("contact.whatsappUs")}
              </span>
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
