"use client";
import { useRef, type ReactNode, type MouseEvent } from "react";

export default function SpotlightCard({ children, className = "", spotlightColor = "rgba(201, 151, 44, 0.22)" }: { children: ReactNode; className?: string; spotlightColor?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
    el.style.setProperty("--o", "1");
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => ref.current?.style.setProperty("--o", "0")}
      className={`group relative overflow-hidden rounded-lg border border-sand bg-ivory ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: "var(--o, 0)", background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), ${spotlightColor}, transparent 70%)` }} />
      <div className="relative">{children}</div>
    </div>
  );
}
