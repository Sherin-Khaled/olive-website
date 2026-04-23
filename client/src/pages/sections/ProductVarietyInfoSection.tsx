import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const varietyItems = [
  {
    title: "Sliced Black Olives",
    description:
      "Convenient sliced olives, ideal for fast food preparation and ready-to-use applications.",
    image: "/figmaAssets/black-olives-2-1.png",
    imageAlt: "Black olives",
    imageClassName: "w-32 h-[103px] object-cover",
    titleClassName:
      "[font-family:'EB_Garamond',Helvetica] font-medium text-neutral-950 text-xl leading-8",
    descriptionClassName:
      "[font-family:'Inter',Helvetica] font-normal text-[#4a5565] text-xs leading-5",
  },
  {
    title: "Whole Black Olives",
    description:
      "Whole black olives with a rich taste and smooth texture, suitable for various culinary uses.",
    image: "/figmaAssets/green-olives-1-1.png",
    imageAlt: "Green olives",
    imageClassName: "w-[235px] h-[172px] object-cover",
    titleClassName:
      "[font-family:'EB_Garamond',Helvetica] font-semibold text-[#293115] text-2xl leading-8",
    descriptionClassName:
      "[font-family:'Inter',Helvetica] font-normal text-[#4a5565] text-base leading-5",
  },
  {
    title: "Pitted Black Olives",
    description:
      "Seedless black olives, easy to use in processing and packaging for different markets.",
    image: "/figmaAssets/black-olives-1-1.png",
    imageAlt: "Black olives",
    imageClassName: "w-32 h-[103px] object-cover",
    titleClassName:
      "[font-family:'EB_Garamond',Helvetica] font-medium text-neutral-950 text-xl leading-8",
    descriptionClassName:
      "[font-family:'Inter',Helvetica] font-normal text-[#4a5565] text-sm leading-5",
  },
];

export const ProductVarietyInfoSection = (): JSX.Element => {
  return (
    <section className="w-full bg-[#f4f6ee] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center">
        <header className="flex max-w-[672px] flex-col items-center text-center">
          <p className="[font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[1.40px] text-[#4a5565]">
            PRODUCT VARIETY
          </p>
          <h2 className="mt-3 [font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[48px] text-neutral-950 sm:text-5xl">
            Black Olives
          </h2>
          <p className="mt-6 [font-family:'Inter',Helvetica] text-base font-normal leading-7 text-[#364153] sm:text-lg sm:leading-[29.2px]">
            High-quality black olives processed under controlled conditions to
            ensure consistent taste, color, and quality for local and
            international markets.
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
        <div className="mt-14 grid w-full grid-cols-[40px_1fr_40px] items-center gap-4 lg:gap-8">
          <button
            type="button"
            aria-label="Previous varieties"
            className="flex h-10 w-10 items-center justify-center"
          >
            <img
              className="h-10 w-10"
              alt="Iconamoon arrow"
              src="/figmaAssets/iconamoon-arrow-right-2-duotone-1.svg"
            />
          </button>
          <div className="grid w-full grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3 md:gap-8 lg:gap-14">
            {varietyItems.map((item) => (
              <Card
                key={item.title}
                className="border-0 bg-transparent shadow-none"
              >
                <CardContent className="flex min-h-[255px] flex-col items-center justify-start p-0 text-center">
                  <div className="flex min-h-[172px] items-end justify-center">
                    <img
                      className={item.imageClassName}
                      alt={item.imageAlt}
                      src={item.image}
                    />
                  </div>
                  <div className="mt-3 flex w-full flex-col items-center">
                    <h3 className={`${item.titleClassName} text-center`}>
                      {item.title}
                    </h3>
                    <p
                      className={`${item.descriptionClassName} mt-2 max-w-[272px] text-center`}
                    >
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next varieties"
            className="flex h-10 w-10 items-center justify-center"
          >
            <img
              className="h-10 w-10"
              alt="Iconamoon arrow"
              src="/figmaAssets/iconamoon-arrow-right-2-duotone.svg"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
