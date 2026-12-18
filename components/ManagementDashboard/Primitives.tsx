"use client";

import { useEffect, useState } from "react";

export function CountUp({
  to,
  pre = "",
  suf = "",
  dec = 0,
  run,
}: {
  to: number;
  pre?: string;
  suf?: string;
  dec?: number;
  run: number;
}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 700);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, run]);
  return (
    <>
      {pre}
      {v.toFixed(dec)}
      {suf}
    </>
  );
}

export function Spark({ data, className }: { data: number[]; className: string }) {
  const max = Math.max(...data),
    min = Math.min(...data),
    n = data.length - 1;
  const pts = data
    .map(
      (v, i) =>
        `${((i / n) * 100).toFixed(1)},${(26 - ((v - min) / (max - min || 1)) * 24).toFixed(1)}`,
    )
    .join(" ");
  return (
    <svg
      viewBox="0 0 100 28"
      preserveAspectRatio="none"
      className={`h-7 w-full ${className}`}
    >
      <polygon points={`0,28 ${pts} 100,28`} fill="currentColor" opacity=".12" />
      <polyline
        points={pts}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Ring({
  pct,
  color,
  track = "#e2e8f0",
  width = 4,
  className = "",
}: {
  pct: number;
  color: string;
  track?: string;
  width?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" className={`-rotate-90 ${className}`}>
      <circle
        cx="18"
        cy="18"
        r="15.9"
        fill="none"
        stroke={track}
        strokeWidth={width}
      />
      <circle
        cx="18"
        cy="18"
        r="15.9"
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={`${pct} ${100 - pct}`}
      />
    </svg>
  );
}
