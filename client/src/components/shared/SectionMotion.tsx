import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type SectionMotionProps = {
  as?: ElementType;
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  debugLabel?: string;
};

export function SectionMotion({
  as,
  id,
  className,
  style,
  children,
}: SectionMotionProps) {
  const Component = as || "section";
  const ref = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reveal = () => {
      setReady(true);
      setVisible(true);
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window) ||
      element.closest("[data-no-reveal]")
    ) {
      reveal();
      return;
    }

    setReady(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting && entry.boundingClientRect.bottom > 0) {
          setVisible(true);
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

  return (
    <Component
      ref={ref}
      id={id}
      className={className}
      style={style}
      data-section-motion="true"
      data-section-ready={ready ? "true" : "false"}
      data-section-visible={visible ? "true" : "false"}
    >
      {children}
    </Component>
  );
}
