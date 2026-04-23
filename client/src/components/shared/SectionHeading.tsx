import { ReactNode } from "react";
import { MotionFadeIn } from "./MotionFadeIn";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "start";
  children?: ReactNode;
  titleColor?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  children,
  titleColor = "text-neutral-950",
  className = "",
}: Props) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-start";
  return (
    <MotionFadeIn className={`flex max-w-[768px] flex-col ${alignClass} ${className}`} as="header">
      {eyebrow && (
        <p className="[font-family:'Inter',Helvetica] text-sm font-semibold uppercase tracking-[1.4px] text-[#55672a] opacity-90">
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 [font-family:'EB_Garamond',Helvetica] text-[34px] font-medium leading-[1.15] sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-6 [font-family:'Inter',Helvetica] text-base font-normal leading-7 text-[#364153] sm:text-lg sm:leading-[29.2px]">
          {description}
        </p>
      )}
      {children}
    </MotionFadeIn>
  );
}
