import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type RevealProps = {
  as?: ElementType;
  id?: string;
  children: ReactNode;
  direction?: "up" | "left" | "right" | "fade";
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

const transformByDirection = {
  up: "translate3d(0, 32px, 0)",
  left: "translate3d(-42px, 0, 0)",
  right: "translate3d(42px, 0, 0)",
  fade: "translate3d(0, 0, 0)",
};

export function Reveal({
  as,
  id,
  children,
  direction = "up",
  delay = 0,
  className,
  style,
}: RevealProps) {
  const Component = as || "div";
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reveal = () => setVisible(true);

    if (element.closest("[data-no-reveal]")) {
      reveal();
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting && entry.boundingClientRect.bottom > 0) {
          reveal();
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -12% 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const cappedDelay = Math.min(Math.max(delay, 0), 600);
  const motionStyle: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible
      ? "translate3d(0, 0, 0)"
      : transformByDirection[direction],
    transitionProperty: "opacity, transform",
    transitionDuration: "850ms",
    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    transitionDelay: `${cappedDelay}ms`,
    willChange: visible ? "auto" : "opacity, transform",
    ...style,
  };

  return (
    <Component ref={ref} id={id} className={className} style={motionStyle}>
      {children}
    </Component>
  );
}
