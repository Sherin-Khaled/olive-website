import { Link } from "wouter";

interface SidePageNavProps {
  leftLabel: string;
  leftHref: string;
  rightLabel: string;
  rightHref: string;
}

/**
 * Subtle vertical-text side page-navigation links.
 *
 * Layout:
 *   Left:  [vertical text] —— horizontal line ——
 *   Right: —— horizontal line —— [vertical text]
 *
 * - The text is rotated vertical and sits at the start (edge) of the line.
 * - The line extends inward toward the page content.
 * - No background, no pill, no rounded box behind the text.
 * - On hover: text slides horizontally inward, line grows and darkens.
 */
export function SidePageNav({ leftLabel, leftHref, rightLabel, rightHref }: SidePageNavProps) {
  const labelClass =
    "[font-family:'Inter',Helvetica] text-[14px] font-semibold uppercase tracking-[3px] text-[#4f6027] opacity-65 transition-all duration-300 ease-out group-hover:opacity-100";
  const lineClass =
    "h-px w-14 bg-[#4f6027] opacity-60 transition-all duration-300 ease-out group-hover:w-20 group-hover:opacity-100";

  return (
    <>
      {/* Left link — text on the edge, line extends to the right */}
      <Link
        href={leftHref}
        aria-label={`Go to ${leftLabel} page`}
        data-testid={`sidenav-left-${leftLabel.toLowerCase()}`}
        className="group fixed left-8 top-1/2 z-40 hidden -translate-y-1/2 flex-row items-center gap-3 lg:flex"
      >
        <span
          className={`${labelClass} group-hover:translate-x-1`}
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}
        >
          {leftLabel}
        </span>
        <span className={lineClass} aria-hidden="true" />
      </Link>

      {/* Right link — line extends to the left, text on the edge */}
      <Link
        href={rightHref}
        aria-label={`Go to ${rightLabel} page`}
        data-testid={`sidenav-right-${rightLabel.toLowerCase()}`}
        className="group fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 flex-row items-center gap-3 lg:flex"
      >
        <span className={lineClass} aria-hidden="true" />
        <span
          className={`${labelClass} group-hover:-translate-x-1`}
          style={{ writingMode: "vertical-rl" }}
        >
          {rightLabel}
        </span>
      </Link>
    </>
  );
}
