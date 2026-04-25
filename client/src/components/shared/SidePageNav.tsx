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
 * - Visible from desktop size (`hidden lg:flex`).
 * - Thin line + vertical text in dark green #4F6027.
 * - Light translucent background behind the text only (debug visibility).
 * - On hover the text slides slightly downward and the line lengthens.
 */
export function SidePageNav({ leftLabel, leftHref, rightLabel, rightHref }: SidePageNavProps) {
  const labelStyle: React.CSSProperties = {
    background: "rgba(244, 246, 238, 0.65)",
    padding: "6px 4px",
    borderRadius: "10px",
  };

  return (
    <>
      {/* Left link */}
      <Link
        href={leftHref}
        aria-label={`Go to ${leftLabel} page`}
        data-testid={`sidenav-left-${leftLabel.toLowerCase()}`}
        className="group fixed left-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span
          className="h-14 w-px bg-[#4f6027] transition-all duration-300 ease-out group-hover:h-20"
          aria-hidden="true"
        />
        <span
          className="[font-family:'Inter',Helvetica] text-[14px] font-semibold uppercase tracking-[3px] text-[#4f6027] transition-all duration-300 ease-out group-hover:translate-y-1"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", ...labelStyle }}
        >
          {leftLabel}
        </span>
      </Link>

      {/* Right link */}
      <Link
        href={rightHref}
        aria-label={`Go to ${rightLabel} page`}
        data-testid={`sidenav-right-${rightLabel.toLowerCase()}`}
        className="group fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span
          className="h-14 w-px bg-[#4f6027] transition-all duration-300 ease-out group-hover:h-20"
          aria-hidden="true"
        />
        <span
          className="[font-family:'Inter',Helvetica] text-[14px] font-semibold uppercase tracking-[3px] text-[#4f6027] transition-all duration-300 ease-out group-hover:translate-y-1"
          style={{ writingMode: "vertical-rl", ...labelStyle }}
        >
          {rightLabel}
        </span>
      </Link>
    </>
  );
}
