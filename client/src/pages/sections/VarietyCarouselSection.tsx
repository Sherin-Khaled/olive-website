import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const varietyItems = [
  {
    title: "Sliced Green Olives",
    description:
      "Pre-sliced olives, perfect for salads, pizzas, and ready-to-use food applications.",
    imageSrc: "/figmaAssets/black-olives-2.png",
    imageAlt: "Black olives",
    imageClassName: "w-32 h-[103px] object-cover",
    titleClassName:
      "[font-family:'EB_Garamond',Helvetica] font-medium text-neutral-950 text-xl leading-8",
    descriptionClassName:
      "[font-family:'Inter',Helvetica] font-normal text-[#4a5565] text-xs leading-5",
    cardClassName: "pt-2",
  },
  {
    title: "Whole Green Olives",
    description:
      "Natural whole olives, firm in texture and rich in flavor, ideal for traditional use and bulk supply.",
    imageSrc: "/figmaAssets/green-olives-1.png",
    imageAlt: "Green olives",
    imageClassName: "w-[235px] h-[172px]",
    titleClassName:
      "[font-family:'EB_Garamond',Helvetica] font-semibold text-[#516228] text-2xl leading-8",
    descriptionClassName:
      "[font-family:'Inter',Helvetica] font-normal text-[#4a5565] text-base leading-5",
    cardClassName: "",
  },
  {
    title: "Pitted Green Olives",
    description:
      "Seedless olives, convenient for processing and consumption across various food industries.",
    imageSrc: "/figmaAssets/black-olives-1.png",
    imageAlt: "Black olives",
    imageClassName: "w-32 h-[103px]",
    titleClassName:
      "[font-family:'EB_Garamond',Helvetica] font-medium text-neutral-950 text-xl leading-8",
    descriptionClassName:
      "[font-family:'Inter',Helvetica] font-normal text-[#4a5565] text-sm leading-5",
    cardClassName: "pt-2",
  },
];

export const VarietyCarouselSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
        <header className="flex max-w-[672px] flex-col items-center text-center">
          <p className="[font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[1.40px] text-[#4a5565]">
            PRODUCT VARIETY
          </p>
          <h2 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[48px] text-neutral-950 sm:text-5xl">
            Green Olives
          </h2>
          <p className="mt-6 [font-family:'Inter',Helvetica] text-base font-normal leading-[29.2px] text-[#364153] sm:text-lg">
            Available whole, sliced, pitted, and stuffed — prepared for retail
            and export markets.
          </p>
          <Button
            variant="ghost"
            className="mt-8 h-auto gap-2 p-0 hover:bg-transparent"
          >
            <span className="[font-family:'Inter',Helvetica] text-lg font-medium leading-7 text-[#1f3d2b]">
              Explore this variety
            </span>
            <img className="h-5 w-5" alt="Icon" src="/figmaAssets/icon.svg" />
          </Button>
        </header>
        <div className="mt-16 grid w-full grid-cols-[40px_minmax(0,1fr)_40px] items-center gap-4 lg:gap-8">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 justify-self-start p-0 hover:bg-transparent"
            aria-label="Previous variety"
          >
            <img
              className="h-10 w-10"
              alt="Iconamoon arrow"
              src="/figmaAssets/iconamoon-arrow-right-2-duotone-1.svg"
            />
          </Button>
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-3 md:gap-10 lg:gap-14">
            {varietyItems.map((item) => (
              <Card
                key={item.title}
                className={`border-0 bg-transparent shadow-none ${item.cardClassName}`}
              >
                <CardContent className="flex min-h-[255px] flex-col items-center justify-start p-0 text-center">
                  <img
                    className={item.imageClassName}
                    alt={item.imageAlt}
                    src={item.imageSrc}
                  />
                  <div className="mt-3 flex w-full flex-col items-center justify-center gap-2">
                    <h3 className={`${item.titleClassName} text-center`}>
                      {item.title}
                    </h3>
                    <p
                      className={`${item.descriptionClassName} max-w-[272px] text-center`}
                    >
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 justify-self-end p-0 hover:bg-transparent"
            aria-label="Next variety"
          >
            <img
              className="h-10 w-10"
              alt="Iconamoon arrow"
              src="/figmaAssets/iconamoon-arrow-right-2-duotone.svg"
            />
          </Button>
        </div>
        <p className="mt-12 text-center [font-family:'Inter',Helvetica] text-sm font-normal leading-5 text-neutral-950 opacity-50">
          Drag or swipe to explore varieties
        </p>
      </div>
    </section>
  );
};
