"use client";

import { useEffect, useRef, type ReactNode, type ElementType } from "react";

type Anim = "fade-up" | "fade-in" | "slide-left" | "slide-right";

/** Wraps any element and fades/slides it in when scrolled into view. */
export function AnimateIn({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  animation = "fade-up",
  immediate = false,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  animation?: Anim;
  immediate?: boolean;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);

  useEffect(() => {
    const el = ref.current as HTMLElement | null;
    if (!el) return;

    const trigger = () => {
      if (delay) el.style.animationDelay = `${delay}ms`;
      el.classList.remove("anim-hidden");
      el.classList.add(`anim-${animation}`);
    };

    if (immediate) { trigger(); return; }

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { trigger(); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animation, delay, immediate]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const El = Tag as any;
  return <El ref={ref} className={`anim-hidden ${className}`}>{children}</El>;
}

/** Wraps a grid/list — adds .anim-stagger when scrolled into view,
 *  which triggers nth-child stagger delays on direct children. */
export function StaggerIn({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("anim-stagger");
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
