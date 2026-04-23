import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const specialtiesContent = {
  title: "Specialties",
  description:
    "We offer a diverse range of pickled products, prepared using traditional methods and carefully selected ingredients to ensure quality, flavor, and consistency across every product.",
  cta: "View Full Range",
  image: {
    src: "/figmaAssets/pickles-1.png",
    alt: "Pickles",
  },
  icon: {
    src: "/figmaAssets/icon-4.svg",
    alt: "Icon",
  },
};

export const SpecialtiesHighlightSection = (): JSX.Element => {
  return (
    <section
      className="relative w-full bg-[linear-gradient(0deg,rgba(244,246,238,1)_0%,rgba(244,246,238,1)_100%),linear-gradient(0deg,rgba(250,247,240,1)_0%,rgba(250,247,240,1)_100%)]"
      aria-labelledby="specialties-highlight-title"
    >
      <div className="grid min-h-[574px] grid-cols-1 md:grid-cols-2">
        <div className="flex items-center justify-center px-8 py-16 md:px-10 lg:px-16">
          <img
            className="h-auto w-full max-w-[373px] object-cover"
            alt={specialtiesContent.image.alt}
            src={specialtiesContent.image.src}
          />
        </div>
        <div className="bg-[#d0d8b6] px-8 py-16 md:px-10 lg:px-14">
          <div className="flex h-full items-center">
            <Card className="w-full border-0 bg-transparent shadow-none">
              <CardContent className="flex max-w-[536px] flex-col items-start p-0">
                <header className="mb-6">
                  <h2
                    id="specialties-highlight-title"
                    className="[font-family:'EB_Garamond',Helvetica] text-4xl font-medium leading-[48px] tracking-[0] text-neutral-950 md:text-5xl"
                  >
                    {specialtiesContent.title}
                  </h2>
                </header>
                <p className="max-w-[532px] [font-family:'Inter',Helvetica] text-lg font-normal leading-[29.2px] tracking-[0] text-[#364153]">
                  {specialtiesContent.description}
                </p>
                <Button
                  type="button"
                  className="mt-12 h-auto rounded-xl bg-[#1f3d2b] px-6 py-4 [font-family:'Inter',Helvetica] text-base font-medium leading-6 tracking-[0] text-white hover:bg-[#1f3d2b]/90"
                >
                  <span>{specialtiesContent.cta}</span>
                  <img
                    className="h-[18px] w-[18px]"
                    alt={specialtiesContent.icon.alt}
                    src={specialtiesContent.icon.src}
                  />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
