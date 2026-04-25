import { Link } from "wouter";

interface SidePageNavProps {
  leftLabel: string;
  leftHref: string;
  rightLabel: string;
  rightHref: string;
}

/**
 * Subtle vertical side page-navigation links.
 * - Fixed to the viewport, vertically centered.
 * - Desktop only (hidden on mobile/tablet via `hidden xl:flex`).
 * - No background, no card style — just a thin line and vertical text.
 * - On hover the text slides slightly downward along the line and
 *   the line lengthens / darkens.
 */
export function SidePageNav({ leftLabel, leftHref, rightLabel, rightHref }: SidePageNavProps) {
  return (
    <>
      {/* Left link */}
      <Link
        href={leftHref}
        aria-label={`Go to ${leftLabel} page`}
        data-testid={`sidenav-left-${leftLabel.toLowerCase()}`}
        className="group fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span
          className="h-10 w-px bg-[#4f6027]/40 transition-all duration-300 ease-out group-hover:h-16 group-hover:bg-[#4f6027]"
          aria-hidden="true"
        />
        <span
          className="[font-family:'Inter',Helvetica] text-[11px] font-medium uppercase tracking-[3px] text-[#4f6027]/70 transition-all duration-300 ease-out group-hover:translate-y-1 group-hover:text-[#3a4a1c]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {leftLabel}
        </span>
      </Link>

      {/* Right link */}
      <Link
        href={rightHref}
        aria-label={`Go to ${rightLabel} page`}
        data-testid={`sidenav-right-${rightLabel.toLowerCase()}`}
        className="group fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span
          className="h-10 w-px bg-[#4f6027]/40 transition-all duration-300 ease-out group-hover:h-16 group-hover:bg-[#4f6027]"
          aria-hidden="true"
        />
        <span
          className="[font-family:'Inter',Helvetica] text-[11px] font-medium uppercase tracking-[3px] text-[#4f6027]/70 transition-all duration-300 ease-out group-hover:translate-y-1 group-hover:text-[#3a4a1c]"
          style={{ writingMode: "vertical-rl" }}
        >
          {rightLabel}
        </span>
      </Link>
    </>
  );
}
