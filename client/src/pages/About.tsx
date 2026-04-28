import { Link } from "wouter";
import { Leaf, Droplet, Sprout, Factory, Sun, Settings, Package, Ship, Globe } from "lucide-react";
import { stats, certifications } from "@/lib/productData";
import { StatCard, CertCard, StepCard, IconCircle, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";
import { ProcessTimeline } from "@/components/shared/ScrollProcessTimeline";

const capabilities = [
  { icon: <Leaf className="h-5 w-5" />, title: "Premium Olives", body: "Green, black, and Kalamata olives in various sizes including whole, pitted, sliced, and stuffed." },
  { icon: <Droplet className="h-5 w-5" />, title: "Olive Oil", body: "Extra virgin and virgin olive oil extracted from the finest olives using cold-press methods." },
  { icon: <Sprout className="h-5 w-5" />, title: "Pickled Vegetables", body: "Traditional Egyptian pickles including peppers, cucumbers, lemons, and mixed vegetables." },
  { icon: <Factory className="h-5 w-5" />, title: "Production Capacity", body: "With more processing facilities and reliable supply chains across markets worldwide." },
];

const farmToTable = [
  { icon: <Sun className="h-5 w-5" />, title: "Cultivation", description: "Sustainable farming in fertile Egyptian regions" },
  { icon: <Settings className="h-5 w-5" />, title: "Processing", description: "Modern facilities with strict quality control" },
  { icon: <Package className="h-5 w-5" />, title: "Packaging", description: "Safe packaging for global distribution" },
  { icon: <Ship className="h-5 w-5" />, title: "Export", description: "Reliable shipping to 35+ countries" },
];

export default function About() {
  return (
    <>
      <SidePageNav leftLabel="Quality" leftHref="/quality" rightLabel="Export" rightHref="/export" />
      {/* 1. Hero */}
      <section
        className="relative w-full"
        style={{
          backgroundImage: `linear-gradient(rgba(20,40,20,0.55), rgba(20,40,20,0.55)), url('/export/lucio-patone-Gt4FnWPbjfo-unsplash_1777283704429.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[300px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-32 text-center text-white">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#d0d8b6]">
            Al Baraka
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium sm:text-5xl">
            About Us
          </h1>
          <p className="mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/85">
            A heritage of premium olives and pickled vegetables, exported with pride from Egyptian soil to the world.
          </p>
        </div>
      </section>

      {/* 2. Our Story — Process Timeline */}
      <section className="w-full bg-white py-16">
        <div className="mx-auto w-full max-w-[1248px] px-4 text-center sm:px-6 lg:px-8">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Our Story
          </p>

          <h2 className="mt-2 [font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            From Family Roots to Global Export
          </h2>

          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            A journey built on Egyptian olive farming, careful production, and long-term trust with international buyers.
          </p>
        </div>

        <div className="mt-14">
          <ProcessTimeline
            steps={[
              {
                eyebrow: "1990",
                icon: <Sprout className="h-5 w-5" />,
                title: "Founded on Olive Farming",
                description:
                  "Al Baraka began as a family-driven olive business rooted in Egyptian agriculture, focused on cultivating quality olives with care and consistency.",
                imageSrc: "/about/olive_at_story_section_1777404809644.jpg",
              },
              {
                eyebrow: "GROWTH",
                icon: <Factory className="h-5 w-5" />,
                title: "From Farm to Production",
                description:
                  "Over the years, our work expanded from cultivation into sorting, processing, packing, and preparing olives for wider commercial markets.",
                videoSrc: "/about/vecteezy_olive-grove-during-sunset-on-a-hillside-in-a-mediterr_1777404740079.mp4", 
              },
              {
                eyebrow: "EXPORT",
                icon: <Ship className="h-5 w-5" />,
                title: "Reaching International Markets",
                description:
                  "With growing experience in packaging, quality control, and logistics, Al Baraka developed export-ready solutions for retailers, distributors, and food service partners.",
                imageSrc: "/export/shipping_1777381084016.jpg",
              },
            ]}
          />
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

      {/* 4. Products & Capabilities */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Products & Capabilities
            </h2>
            <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Comprehensive range of premium olive products with world-class production facilities
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
            {capabilities.map(c => (
              <div key={c.title} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <IconCircle>{c.icon}</IconCircle>
                  <div>
                    <h3 className="[font-family:'Inter',Helvetica] text-base font-semibold text-neutral-900">{c.title}</h3>
                    <p className="mt-1 [font-family:'Inter',Helvetica] text-sm text-neutral-600">{c.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Certifications & Standards */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Certifications & Standards
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-700">
              Our products meet the highest global standards with certifications from leading international bodies
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* 6. From Farm to Table */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              From Farm to Table
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Every step carefully managed to ensure premium quality and freshness
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {farmToTable.map(s => (
              <StepCard key={s.title} icon={s.icon} title={s.title} description={s.description} />
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {["/figmaAssets/imagewithfallback.png", "/figmaAssets/green-olives-1.png", "/figmaAssets/black-olives-1.png"].map((src, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl">
                <img src={src} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Global Presence */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="flex items-center justify-center gap-2 text-white">
            <Globe className="h-5 w-5" />
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium sm:text-3xl">Global Presence</h2>
          </div>
          <p className="mt-2 text-center [font-family:'Inter',Helvetica] text-sm text-white/90">
            Exporting premium Egyptian olives to over 35 countries across 4 continents
          </p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { value: "35+", label: "Countries Served" },
              { value: "4", label: "Continents" },
              { value: "100%", label: "Export Quality" },
            ].map(s => (
              <div key={s.label} className="rounded-xl bg-white/10 p-6 text-center">
                <StatCard value={s.value} label={s.label} dark />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Start Your Export Order Today */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px] text-center">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
            Start Your Export Order Today
          </h2>
          <p className="mx-auto mt-2 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-600">
            Join hundreds of satisfied partners worldwide. Our export team is ready to discuss your requirements and provide custom solutions for your business.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
              <span
                className="inline-flex cursor-pointer items-center justify-center rounded-md px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(79,96,39,0.55)] transition-transform hover:scale-[1.02]"
                style={{ background: BRAND_GRADIENT }}
              >
                Request Export Quote
              </span>
            </Link>
            <Link href="/contact">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#4f6027] bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                Contact Us
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
