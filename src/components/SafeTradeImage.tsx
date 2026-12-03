"use client";
import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

/** Tries `src`, then `fallbackSrc` (if given), then a branded placeholder. Never shows a broken-image icon. */
export default function SafeTradeImage({ src, fallbackSrc, alt, className = "", label }: { src: string; fallbackSrc?: string; alt: string; className?: string; label?: string }) {
  const [stage, setStage] = useState(0); // 0 = src, 1 = fallback, 2 = failed
  const [loaded, setLoaded] = useState(false);
  const current = stage === 0 ? src : fallbackSrc;
  if (stage >= 2 || !current) {
    return (
      <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-gold-tint via-cream-2 to-cream text-gold-dark ${className}`}>
        <ImageIcon className="h-8 w-8" aria-hidden />
        <span className="px-4 text-center text-sm text-charcoal">{label ?? alt}</span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && <div className="shimmer absolute inset-0" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={current} src={current} alt={alt} loading="lazy" onLoad={() => setLoaded(true)}
        onError={() => { setLoaded(false); setStage((s) => (s === 0 && fallbackSrc ? 1 : 2)); }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
