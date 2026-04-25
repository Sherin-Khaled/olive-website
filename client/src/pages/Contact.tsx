import { useState } from "react";
import { MessageCircle, Mail, Phone, Building2, MapPin, Clock, Check } from "lucide-react";
import { Link } from "wouter";
import { ContactOptionCard, ContactInfoCard, BRAND_GRADIENT } from "@/components/shared/Bits";
import { SidePageNav } from "@/components/shared/SidePageNav";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <SidePageNav leftLabel="Export" leftHref="/export" rightLabel="Home" rightHref="/" />
      {/* 1. Hero */}
      <section
        className="relative w-full bg-[#F4F6EE]"
        style={{
          backgroundImage: `linear-gradient(rgba(244,246,238,0.6), rgba(244,246,238,0.6)), url('/figmaAssets/imagewithfallback.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto flex min-h-[260px] w-full max-w-[1248px] flex-col items-center justify-center px-6 py-16 text-center">
          <p className="[font-family:'Inter',Helvetica] text-xs font-semibold uppercase tracking-[2px] text-[#4f6027]">
            Get in Touch
          </p>
          <h1 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium text-[#4f6027] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-neutral-700">
            Get in touch for inquiries, export orders, or product information
          </p>
        </div>
      </section>

      {/* 2. Quick Contact Options */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Quick Contact Options
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Choose your preferred way to reach us
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
            <ContactOptionCard
              icon={<MessageCircle className="h-5 w-5" />}
              title="WhatsApp"
              description="Get instant responses to your inquiries"
              value="+20 1010008002"
              cta="Chat Now"
              href="https://wa.me/201010008002"
            />
            <ContactOptionCard
              icon={<Mail className="h-5 w-5" />}
              title="Email"
              description="Send us a detailed message"
              value="albarakaolives@yahoo.com"
              cta="Email Now"
              href="mailto:albarakaolives@yahoo.com"
            />
            <ContactOptionCard
              icon={<Phone className="h-5 w-5" />}
              title="Phone"
              description="Speak directly with our team"
              value="+20 1010008002"
              cta="Call Now"
              href="tel:+201010008002"
            />
          </div>
        </div>
      </section>

      {/* 3. Send Us a Message */}
      <section className="w-full bg-[#F4F6EE] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-[1248px] grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Send Us a Message
            </h2>
            <p className="mt-3 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Whether you're interested in bulk orders, custom packaging, or have questions about our products, our team is here to help.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Fast response within 24 hours",
                "Custom quotes for bulk orders",
                "Expert product guidance",
                "Flexible packaging solutions",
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
          </div>
          <form
            onSubmit={e => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="rounded-xl bg-white p-6 shadow-sm sm:p-8"
            data-testid="form-contact"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">Name</label>
                <input required className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Your name" data-testid="input-name" />
              </div>
              <div>
                <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">Email</label>
                <input required type="email" className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="your@email.com" data-testid="input-email" />
              </div>
            </div>
            <div className="mt-4">
              <label className="[font-family:'Inter',Helvetica] text-sm font-medium text-neutral-800">Message</label>
              <textarea required rows={5} className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Your message…" data-testid="input-message" />
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-md py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
              style={{ background: BRAND_GRADIENT }}
              data-testid="button-send-message"
            >
              {submitted ? "Sent — thank you!" : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      {/* 4. Business Information */}
      <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1248px]">
          <div className="text-center">
            <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium text-neutral-900 sm:text-4xl">
              Business Information
            </h2>
            <p className="mt-2 [font-family:'Inter',Helvetica] text-sm text-neutral-600">
              Visit us or reach out during business hours
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
            <ContactInfoCard
              icon={<Building2 className="h-5 w-5" />}
              title="Company Name"
              lines={["Al Baraka Olives Export", "Premium Egyptian Olives"]}
            />
            <ContactInfoCard
              icon={<MapPin className="h-5 w-5" />}
              title="Address"
              lines={["Industrial Zone, Block 5", "Cairo, Egypt", "Postal Code: 12345"]}
            />
            <ContactInfoCard
              icon={<Clock className="h-5 w-5" />}
              title="Working Hours"
              lines={["Sunday – Thursday", "9:00 AM – 5:00 PM (EET)", "Closed on Fridays & Saturdays"]}
            />
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8" style={{ background: BRAND_GRADIENT }}>
        <div className="mx-auto w-full max-w-[1248px] text-center text-white">
          <h2 className="[font-family:'EB_Garamond',Helvetica] text-3xl font-medium sm:text-4xl">Ready to Start Your Order?</h2>
          <p className="mx-auto mt-3 max-w-2xl [font-family:'Inter',Helvetica] text-sm text-white/90">
            Our export team is standing by to discuss your requirements, provide custom quotes, and guide you through the ordering process.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/export">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-[#4f6027]">
                Request Quote
              </span>
            </Link>
            <a href="https://wa.me/201010008002" target="_blank" rel="noopener noreferrer">
              <span className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/70 bg-transparent px-6 py-3 [font-family:'Inter',Helvetica] text-sm font-semibold text-white">
                WhatsApp Us
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
