import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const packagingOptions = [
  {
    title: "Glass & plastic jars",
    description: "450g+",
    icon: "/figmaAssets/container.svg",
  },
  {
    title: "plastic containers",
    description: "Food servic5kg & 10kge",
    icon: "/figmaAssets/container-4.svg",
  },
  {
    title: "Plastic barrels",
    description: "Up to 160kg",
    icon: "/figmaAssets/container-2.svg",
  },
  {
    title: "Cans",
    description: "Suitable for black & green olives",
    icon: "/figmaAssets/container-1.svg",
  },
];

export const PackagingOptionsSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-6 py-10 md:px-10 lg:px-16 xl:px-24">
      <div className="mx-auto grid max-w-[1248px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,536px)_minmax(320px,426px)] lg:justify-between lg:gap-16">
        <div className="flex w-full flex-col items-start">
          <header className="flex w-full flex-col items-start gap-6">
            <div className="flex w-full flex-col items-start gap-3">
              <p className="top-px left-0 [font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[1.40px] text-[#4a5565]">
                PACKAGING SOLUTIONS
              </p>
              <h2 className="[font-family:'EB_Garamond',Helvetica] text-[40px] font-medium leading-[48px] tracking-[0] text-neutral-950 md:text-5xl">
                Flexible Packaging Options
              </h2>
            </div>
            <p className="[font-family:'Inter',Helvetica] text-lg font-normal leading-[29.2px] tracking-[0] text-[#364153]">
              Our products are packed in glass jars, plastic containers, cans,
              and bulk barrels, with private label options tailored to your
              market needs.
            </p>
          </header>
          <div className="mt-10 flex w-full flex-col items-start gap-12">
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {packagingOptions.map((option) => (
                <Card
                  key={option.title}
                  className="rounded-[14px] border-0 bg-white shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
                >
                  <CardContent className="flex min-h-[110px] items-start gap-3 p-4">
                    <img
                      className="h-10 w-10 shrink-0"
                      alt={option.title}
                      src={option.icon}
                    />
                    <div className="flex min-w-0 flex-col items-start gap-1 pt-0.5">
                      <h3 className="[font-family:'Inter',Helvetica] text-lg font-normal leading-[27px] tracking-[0] text-neutral-950">
                        {option.title}
                      </h3>
                      <p className="[font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#4a5565]">
                        {option.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex flex-wrap items-start gap-4">
              <Button className="h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 [font-family:'Inter',Helvetica] text-base font-medium leading-6 tracking-[0] text-white hover:bg-[#183121]">
                <span>View All Packaging</span>
                <img
                  className="h-[18px] w-[18px]"
                  alt="Icon"
                  src="/figmaAssets/icon-4.svg"
                />
              </Button>
              <Button
                variant="outline"
                className="h-auto rounded-xl border-[1.6px] border-solid border-[#1f3d2b] bg-transparent px-6 py-4 [font-family:'Inter',Helvetica] text-base font-medium leading-6 tracking-[0] text-[#1f3d2b] hover:bg-[#1f3d2b]/5"
              >
                Request Export Quote
              </Button>
            </div>
          </div>
        </div>
        <aside className="w-full">
          <div className="overflow-hidden rounded-2xl">
            <img
              className="h-auto w-full object-cover"
              alt="Jar packaging filled with olives"
              src="/figmaAssets/imagewithfallback.png"
            />
          </div>
        </aside>
      </div>
    </section>
  );
};
