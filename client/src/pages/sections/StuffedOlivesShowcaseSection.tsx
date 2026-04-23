import { Card, CardContent } from "@/components/ui/card";

const oliveItems = [
  {
    src: "/figmaAssets/jalepeno-3.png",
    alt: "Stuffed olive selection",
    className:
      "w-[74px] sm:w-[110px] md:w-[140px] lg:w-[170px] h-auto object-contain",
  },
  {
    src: "/figmaAssets/jalepeno-4.png",
    alt: "Stuffed olive selection",
    className:
      "w-[70px] sm:w-[104px] md:w-[132px] lg:w-40 h-auto object-contain",
  },
  {
    src: "/figmaAssets/jalepeno-1.png",
    alt: "Stuffed olive selection",
    className:
      "w-[82px] sm:w-[120px] md:w-[150px] lg:w-[190px] h-auto object-contain",
  },
  {
    src: "/figmaAssets/jalepeno-2-1.png",
    alt: "Stuffed olive selection",
    className:
      "w-[66px] sm:w-[96px] md:w-[118px] lg:w-[150px] h-auto object-contain",
  },
  {
    src: "/figmaAssets/jalepeno-4.png",
    alt: "Stuffed olive selection",
    className:
      "w-[70px] sm:w-[104px] md:w-[132px] lg:w-[170px] h-auto object-contain",
  },
];

export const StuffedOlivesShowcaseSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <Card className="border-0 bg-transparent shadow-none">
        <CardContent className="mx-auto flex w-full max-w-[1100px] flex-col items-center px-0">
          <header className="flex w-full max-w-[545px] flex-col items-center text-center">
            <p className="[font-family:'Inter',Helvetica] text-[10px] font-normal uppercase tracking-[1.40px] text-[#4a5565] sm:text-sm leading-5">
              PREMIUM SELECTION
            </p>
            <h2 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-[32px] font-medium leading-[1.1] text-neutral-950 sm:text-[40px] lg:text-5xl">
              Stuffed Olives
            </h2>
            <p className="mt-6 max-w-[545px] [font-family:'Inter',Helvetica] text-sm font-normal leading-[24px] text-[#364153] sm:text-base sm:leading-7 lg:text-lg lg:leading-[29.2px]">
              Our premium stuffed olives are carefully selected and filled with
              high-quality ingredients to deliver rich flavor and consistent
              quality. Designed for retail, food service, and export markets.
            </p>
          </header>
          <div className="mt-12 flex w-full items-end justify-center gap-4 sm:gap-6 md:gap-8 lg:mt-[98px] lg:gap-10">
            {oliveItems.map((item, index) => (
              <img
                key={`olive-item-${index}`}
                className={item.className}
                alt={item.alt}
                src={item.src}
              />
            ))}
          </div>
          <img
            className="mt-10 h-20 w-auto object-cover sm:h-24 lg:hidden"
            alt="Stuffed olives detail"
            src="/figmaAssets/images--3--1.png"
          />
        </CardContent>
      </Card>
    </section>
  );
};
