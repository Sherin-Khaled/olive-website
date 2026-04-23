import { Button } from "@/components/ui/button";

const heroButtons = [
  {
    label: "View all Products",
    variant: "primary" as const,
  },
  {
    label: "View Packaging",
    variant: "secondary" as const,
  },
];

export const PremiumOlivesHeroSection = (): JSX.Element => {
  return (
    <section
      className="relative w-full bg-[linear-gradient(180deg,rgba(250,247,240,0)_0%,rgba(148,146,142,0.2)_100%),url(..//figmaAssets/productshero.png)_50%_50%_/_cover] px-6 pb-24 pt-20 md:px-10 lg:px-20 xl:px-56 xl:pt-24 xl:pb-[264px]"
      aria-labelledby="premium-olives-hero-title"
    >
      <div className="mx-auto flex w-full max-w-[992px] flex-col items-center text-center">
        <p className="opacity-90 [font-family:'Inter',Helvetica] text-base font-semibold tracking-[1.60px] text-[#55672a]">
          OUR PRODUCTS
        </p>
        <header className="mt-4 flex w-full flex-col items-center">
          <h1
            id="premium-olives-hero-title"
            className="[font-family:'EB_Garamond',Helvetica] text-[42px] font-medium leading-tight text-[#627631] sm:text-6xl xl:text-7xl xl:leading-[90px]"
          >
            Premium Egyptian Olives
          </h1>
          <p className="mt-6 max-w-[768px] opacity-90 [font-family:'Inter',Helvetica] text-base font-medium leading-7 text-[#39443c] sm:text-lg md:text-xl md:leading-[32.5px]">
            From whole green to stuffed varieties, pickled vegetables, and
            premium olive oil — explore our full range of authentic
            Mediterranean flavors
          </p>
        </header>
        <nav
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          aria-label="Premium olives actions"
        >
          {heroButtons.map((button) => {
            const isPrimary = button.variant === "primary";

            return (
              <Button
                key={button.label}
                type="button"
                className={
                  isPrimary
                    ? "h-auto rounded-[10px] px-[46px] py-[15px] [font-family:'Inter',Helvetica] text-base font-bold leading-6 text-white shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] bg-[linear-gradient(90deg,rgba(79,96,39,1)_0%,rgba(81,98,40,1)_8%,rgba(83,101,41,1)_15%,rgba(85,103,42,1)_23%,rgba(87,106,43,1)_31%,rgba(90,108,44,1)_38%,rgba(92,111,45,1)_46%,rgba(94,113,46,1)_54%,rgba(96,116,48,1)_62%,rgba(98,118,49,1)_69%,rgba(100,120,50,1)_77%,rgba(103,123,51,1)_85%,rgba(105,125,52,1)_92%,rgba(107,128,53,1)_100%)] hover:opacity-95"
                    : "relative h-auto rounded-[10px] bg-[#00000001] px-[47px] py-[15px] [font-family:'Inter',Helvetica] text-base font-bold leading-6 text-[#55672a] shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a,0px_0px_4px_#00000040,inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-[10px] before:p-px before:content-[''] before:[background:linear-gradient(136deg,rgba(255,255,255,1)_0%,rgba(79,96,39,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] hover:bg-[#00000003]"
                }
                variant="ghost"
              >
                <span className="relative z-[2]">{button.label}</span>
              </Button>
            );
          })}
        </nav>
      </div>
    </section>
  );
};
