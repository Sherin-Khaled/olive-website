import { Button } from "@/components/ui/button";

const ctaButtons = [
  {
    label: "Request Export Quote",
    variant: "primary" as const,
  },
  {
    label: "Contact Sales Team",
    variant: "secondary" as const,
  },
];

export const ImportInquiryCtaSection = (): JSX.Element => {
  return (
    <section
      className="w-full bg-[linear-gradient(135deg,rgba(79,96,39,1)_0%,rgba(81,99,40,1)_7%,rgba(83,101,42,1)_14%,rgba(85,104,43,1)_21%,rgba(86,106,44,1)_29%,rgba(88,109,45,1)_36%,rgba(90,111,47,1)_43%,rgba(92,114,48,1)_50%,rgba(94,116,49,1)_57%,rgba(96,118,49,1)_64%,rgba(98,120,50,1)_71%,rgba(101,122,51,1)_79%,rgba(103,124,52,1)_86%,rgba(105,126,52,1)_93%,rgba(107,128,53,1)_100%)] px-6 py-16 sm:px-10 md:px-12 lg:px-[63.6px] lg:py-20"
      aria-labelledby="import-inquiry-cta-title"
    >
      <div className="mx-auto flex min-h-[240px] w-full max-w-[992px] flex-col items-center justify-center text-center">
        <header className="flex w-full max-w-[815px] flex-col items-center">
          <h2
            id="import-inquiry-cta-title"
            className="[font-family:'EB_Garamond',Helvetica] text-[34px] font-medium leading-tight text-white sm:text-[40px] md:text-5xl md:leading-[48px]"
          >
            Ready to import premium Egyptian olives?
          </h2>
          <p className="mt-6 max-w-[768px] [font-family:'Inter',Helvetica] text-base font-normal leading-7 text-white/90 sm:text-lg md:text-xl md:leading-[32.5px]">
            Contact us for export pricing, custom packaging solutions, and
            private labeling options.
          </p>
        </header>
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          {ctaButtons.map((button) => (
            <Button
              key={button.label}
              type="button"
              variant="ghost"
              className={
                button.variant === "primary"
                  ? "h-auto rounded-xl bg-white px-6 py-4 [font-family:'Inter',Helvetica] text-lg font-normal leading-7 text-[#4f6027] shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] hover:bg-white/95"
                  : "h-auto rounded-xl border-[1.6px] border-white bg-transparent px-6 py-4 [font-family:'Inter',Helvetica] text-lg font-normal leading-7 text-white shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] hover:bg-white/10"
              }
            >
              {button.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};
