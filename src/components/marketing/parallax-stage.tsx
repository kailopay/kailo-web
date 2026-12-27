"use client";

import { useEffect, useRef } from "react";

type ParallaxStageProps = {
  children: React.ReactNode;
  className?: string;
};

export function ParallaxStage({ children, className }: ParallaxStageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let frame = 0;

    const updateScroll = () => {
      const rect = node.getBoundingClientRect();
      const midpoint = rect.top + rect.height / 2;
      const progress = (window.innerHeight / 2 - midpoint) / window.innerHeight;
      node.style.setProperty("--parallax", progress.toFixed(4));
      frame = 0;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScroll);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty("--pointer-x", x.toFixed(4));
      node.style.setProperty("--pointer-y", y.toFixed(4));
    };

    const onPointerLeave = () => {
      node.style.setProperty("--pointer-x", "0");
      node.style.setProperty("--pointer-y", "0");
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    node.addEventListener("pointermove", onPointerMove);
    node.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      node.removeEventListener("pointermove", onPointerMove);
      node.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className ? `landing-stage ${className}` : "landing-stage"}>
      {children}
    </div>
  );
}
