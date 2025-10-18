"use client";
import { useEffect, useState } from 'react';

export default function AnimatedCounter({ to, duration = 1200, suffix = '' }: { to: number; duration?: number; suffix?: string; }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setValue(Math.round(to * p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return <span aria-label={`${to}${suffix}`}>{value.toLocaleString()}{suffix}</span>;
}
