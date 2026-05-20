interface ImageHoverCardProps {
  src: string;
  title: string;
  alt?: string;
  aspect?: string;
  className?: string;
  rounded?: string;
  testId?: string;
}

/**
 * Image card with a premium hover effect:
 *  - Image scales to 1.06
 *  - Dark overlay (rgba(0,0,0,0.3)) fades in
 *  - Title fades in centered, white
 *  - Transitions: 300ms ease
 *  - Image stays clipped inside the rounded container; no layout shift
 */
export function ImageHoverCard({
  src,
  title,
  alt,
  aspect = "aspect-[4/3]",
  className = "",
  rounded = "rounded-lg",
  testId,
}: ImageHoverCardProps) {
  return (
    <div
      className={`group relative w-full overflow-hidden ${aspect} ${rounded} ${className}`}
      data-testid={testId ?? `image-hover-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <img
        src={src}
        alt={alt ?? title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06]"
      />
      {/* Dark overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        style={{ background: "rgba(0,0,0,0.3)" }}
        aria-hidden="true"
      />
      {/* Title */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
        <span className="opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 [font-family:'EB_Garamond',Helvetica] text-center text-lg font-medium text-white drop-shadow-md sm:text-xl">
          {title}
        </span>
      </div>
    </div>
  );
}
