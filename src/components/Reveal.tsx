"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/**
 * Fades + slides children in when they scroll into view.
 * `immediate` = animate on page load with pure CSS (use for above-the-fold content,
 * so it is visible even before JavaScript hydrates).
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  if (immediate) {
    return (
      <Tag className={`animate-fade-up ${className}`} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
