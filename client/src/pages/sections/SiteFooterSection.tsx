import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const quickLinks = ["Home", "Products", "About Us", "Contact"];

const productLinks = [
  "Green Olives",
  "Black Olives",
  "Olive Oil",
  "Pickled Vegetables",
];

const contactItems = [
  {
    icon: "/figmaAssets/icon-1.svg",
    label: "info@albaraka-olives.com",
    href: "mailto:info@albaraka-olives.com",
  },
  {
    icon: "/figmaAssets/icon-3.svg",
    label: "+20 123 456 7890",
    href: "tel:+201234567890",
  },
];

const legalLinks = ["Privacy Policy", "Terms of Service"];

export const SiteFooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#4f6027]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 pt-12 pb-0 sm:px-10 lg:px-[79.6px]">
        <Card className="border-0 bg-transparent shadow-none rounded-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <section className="flex max-w-56 flex-col items-start gap-4">
                <header className="w-full">
                  <h2 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-medium leading-8 tracking-[0] text-white">
                    Al Baraka
                  </h2>
                </header>
                <p className="[font-family:'Inter',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-200">
                  Premium Egyptian olives and olive oil, cultivated with care
                  and exported with pride.
                </p>
                <img
                  className="h-5 w-full"
                  alt="Social links"
                  src="/figmaAssets/container-3.svg"
                />
              </section>
              <nav
                aria-label="Quick Links"
                className="flex max-w-56 flex-col items-start gap-4"
              >
                <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium leading-7 tracking-[0] text-white">
                  Quick Links
                </h3>
                <ul className="flex flex-col items-start gap-2">
                  {quickLinks.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        className="[font-family:'Inter',Helvetica] text-left text-base font-normal leading-6 tracking-[0] text-gray-200 transition-opacity hover:opacity-80 focus:outline-none focus:ring-0"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav
                aria-label="Our Products"
                className="flex max-w-56 flex-col items-start gap-4"
              >
                <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium leading-7 tracking-[0] text-white">
                  Our Products
                </h3>
                <ul className="flex flex-col items-start gap-2">
                  {productLinks.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        className="[font-family:'Inter',Helvetica] text-left text-base font-normal leading-6 tracking-[0] text-gray-200 transition-opacity hover:opacity-80 focus:outline-none focus:ring-0"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              <address className="not-italic flex max-w-56 flex-col items-start gap-4">
                <h3 className="[font-family:'EB_Garamond',Helvetica] text-xl font-medium leading-7 tracking-[0] text-white">
                  Contact Info
                </h3>
                <ul className="flex flex-col items-start gap-3">
                  {contactItems.map((item) => (
                    <li key={item.label} className="flex items-start gap-2">
                      <img
                        className="mt-1 h-[18px] w-[18px] shrink-0"
                        alt=""
                        aria-hidden="true"
                        src={item.icon}
                      />
                      <a
                        href={item.href}
                        className="[font-family:'Inter',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-200 transition-opacity hover:opacity-80"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </address>
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col pt-[32.8px]">
          <Separator className="bg-[#ffffff33]" />
          <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="[font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-gray-200">
              © 2026 Al Baraka. All rights reserved.
            </p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-6"
            >
              {legalLinks.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="[font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-gray-200 transition-opacity hover:opacity-80 focus:outline-none focus:ring-0"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};
