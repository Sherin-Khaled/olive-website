import { Link } from "wouter";
import { Mail, Phone, MessageCircle, MapPin, Leaf, ShieldCheck, HeartHandshake } from "lucide-react";
import { Carousel } from "@/components/shared/Carousel";
import { greenOlives, certifications, stats } from "@/lib/productData";
import { StatCard, CertCard, IconCircle, GradientButton, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { ImageHoverCard } from "@/components/shared/ImageHoverCard";

const journeyImages: { src: string; title: string }[] = [
  { src: "/Home/Gallery/IMG_1244_1777199715023.jpg", title: "Olive Groves" },
  { src: "/Home/Gallery/IMG_1228_1777199715019.jpg", title: "Premium Green Olives" },
  { src: "/Home/Gallery/IMG_1284_1777199836332.jpg", title: "Black Olive Selection" },
  { src: "/Home/Gallery/alexander-schimmeck-wgORzBD2P8U-unsplash_1777199908665.jpg", title: "Stuffed Varieties" },
  { src: "/Home/Gallery/mustafa-akin-aZemcS3SIm8-unsplash_1777199979053.jpg", title: "Whole Olives" },
  { src: "/Home/Gallery/IMG_1292_1777199864569.jpg", title: "Pickled Vegetables" },
];

export default function Home() {
  return (
    <>
      <SidePageNav leftLabel="About" leftHref="/about" rightLabel="Products" rightHref="/products" />
      {/* 1. Hero */}
      {/* 1. Hero */}
      <section className="relative min-h-[460px] w-full overflow-hidden bg-[#1f2b14]">
        {/* Video Background */}
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          controls
        >
          <source
            src="/Home/vecteezy_hand-picking-an-olive-from-the-tree_39398149_1777119680293.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[rgba(20,40,20,0.3)]" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-[460px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-24 text-center text-white">
          <p className="mb-4 [font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#d0d8b6]">
            Premium Olives
          </p>

          <h1 className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-6xl">
            Egyptian Olives, Export-Grade
            <br />
            Quality, Loved Locally
          </h1>

          <p className="mt-5 max-w-2xl [font-family:'Inter',Helvetica] text-base text-white/90 sm:text-lg">
            Bringing the finest Egyptian olives to the world. Family-grown, carefully cultivated and exported globally.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
              <GradientButton testId="button-hero-quote" asLink>
                Request Bulk Quote
              </GradientButton>
            </Link>

            <Link href="/products">
              <span
                className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-colors hover:bg-white/10"
                data-testid="button-hero-products"
              >
                Browse Products
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Our Product Range */}
      <section className="w-full bg-[#F4F6EE] py-24">
        <div className="mx-auto w-full max-w-[1248px] px-6 lg:px-8">

          {/* Header */}
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Our Product Range
            </h2>

            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Discover premium Egyptian olives in various styles and sizes
            </p>
          </div>

          {/* Carousel */}
          <div className="mt-16">
            <Carousel items={greenOlives} />
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <Link href="/catalog">
              <span className="cursor-pointer [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline">
                View All
              </span>
            </Link>
          </div>

        </div>
      </section>

      {/* 3. Al Baraka By Numbers (image right) */}
      <section className="relative w-full overflow-visible bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        {/* Decorative Image */}
        <div className="pointer-events-none absolute right-0 top-1/2 z-0 -translate-y-1/2">
          <img
            src="/Home/premium_photo-1706800283391-8c85b14c529b_1777123395305.png"
            alt="Olive branch"
            className="h-auto w-[420px] object-contain sm:w-[480px] lg:w-[560px]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1248px]">

          {/* 🔹 Centered Title */}
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Al Baraka By Numbers
            </h2>

            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              Trusted quality backed by decades of experience and international reach
            </p>
          </div>

          {/* 🔹 Stats (LEFT aligned under it) */}
          <div className="mt-24 max-w-[520px]">
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              {stats.map(s => (
                <StatCard key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Certifications & Standards */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Certifications & Standards
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Our products meet the highest global standards with certifications from leading international bodies
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map(c => (
              <CertCard
                key={c.code}
                code={c.code}
                desc={c.desc}
                logo={c.logo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Journey */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">

          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Our Journey
            </h2>

            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              From farm to table — witness our journey of quality and excellence
            </p>
          </div>

          {/* 🔹 Bigger Grid */}
          <div className="mx-auto mt-12 grid max-w-[960px] grid-cols-2 gap-4 md:grid-cols-3">
            {journeyImages.map((item, i) => (
              <ImageHoverCard
                key={i}
                src={item.src}
                title={item.title}
                aspect="aspect-[1/1]"
                rounded="rounded-xl"
                testId={`journey-image-${i}`}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/about">
              <span
                className="cursor-pointer [font-family:'Inter',Helvetica] text-sm font-medium text-[#4f6027] hover:underline"
                data-testid="link-viewall-journey"
              >
                View All
              </span>
            </Link>
          </div>

        </div>
      </section>

      {/* 6. Why Choose Al Baraka */}
      <section className="w-full bg-[#F4F6EE] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Why Choose Al Baraka?
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              We offer unmatched quality, flexibility, and customer service, with sustainable farming and packaging solutions
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: <Leaf className="h-6 w-6" />, title: "Sustainable Farming", body: "We practice sustainable agriculture to protect the environment for future generations." },
              { icon: <ShieldCheck className="h-6 w-6" />, title: "Premium Quality", body: "Every olive is hand-selected and processed to ensure the highest quality standards." },
              { icon: <HeartHandshake className="h-6 w-6" />, title: "Customer Centric", body: "We work closely with each customer to deliver tailored solutions for their unique needs." },
            ].map(c => (
              <div key={c.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <div className="flex justify-center">
                  <IconCircle size="lg">{c.icon}</IconCircle>
                </div>
                <h3 className="mt-4 [font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{c.title}</h3>
                <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Get in Touch */}
      <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              For inquiries or custom orders, feel free to reach out through our email, phone, or WhatsApp
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { icon: <Mail className="h-5 w-5" />, title: "Email", value: "info@al-baraka-olives.com" },
              { icon: <Phone className="h-5 w-5" />, title: "Phone", value: "+20 123 456 7890" },
              { icon: <MessageCircle className="h-5 w-5" />, title: "WhatsApp", value: "+20 1010008002" },
              { icon: <MapPin className="h-5 w-5" />, title: "Location", value: "Cairo, Egypt" },
            ].map(c => (
              <div key={c.title} className="rounded-xl border border-neutral-200 bg-white p-5 text-center shadow-sm" data-testid={`contact-${c.title.toLowerCase()}`}>
                <div className="flex justify-center">
                  <IconCircle>{c.icon}</IconCircle>
                </div>
                <h4 className="mt-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-neutral-900">{c.title}</h4>
                <p className="mt-1 break-words [font-family:'Inter',Helvetica] text-xs text-neutral-600">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
