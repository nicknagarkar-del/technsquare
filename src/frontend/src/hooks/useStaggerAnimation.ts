import { useEffect, useRef, useState } from "react";

interface UseStaggerAnimationOptions {
  threshold?: number;
  staggerDelay?: number;
  triggerOnce?: boolean;
}

export function useStaggerAnimation(
  itemCount: number,
  options: UseStaggerAnimationOptions = {},
) {
  const { threshold = 0.1, staggerDelay = 100, triggerOnce = true } = options;
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) observer.unobserve(element);
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, triggerOnce]);

  const getItemStyle = (index: number): React.CSSProperties =>
    ({
      "--stagger-delay": `${index * staggerDelay}ms`,
    }) as React.CSSProperties;

  const getItemClass = (_index: number) =>
    `stagger-item${isVisible ? " is-visible" : ""}`;

  return { ref, isVisible, getItemStyle, getItemClass, itemCount };
}
