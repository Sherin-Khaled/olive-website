import { Button } from "@/components/ui/button";

const navigationItems = [
  { label: "Home", active: false },
  { label: "Products", active: true },
  { label: "Packaging", active: false },
  { label: "Export", active: false },
  { label: "About/Quality", active: false },
  { label: "Contact", active: false },
];

export const TopNavigationSection = (): JSX.Element => {
  return (
    <header className="relative w-full bg-[#4f6027] shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]">
      <div className="mx-auto flex min-h-16 w-full max-w-[1440px] items-center justify-between px-5 pt-4 pb-0 sm:px-8 lg:px-[79.6px]">
        <div className="flex items-center">
          <h1 className="[font-family:'EB_Garamond',Helvetica] text-2xl font-bold leading-8 tracking-[0] text-white whitespace-nowrap">
            Al Baraka
          </h1>
        </div>
        <nav aria-label="Primary" className="flex items-center">
          <ul className="flex items-center gap-4 sm:gap-6 lg:gap-8">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <Button
                  variant="ghost"
                  className={`h-auto p-0 [font-family:'Inter',Helvetica] text-base font-normal leading-6 tracking-[0] whitespace-nowrap hover:bg-transparent hover:text-white ${
                    item.active ? "text-[#d0d8b6]" : "text-white"
                  }`}
                >
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
