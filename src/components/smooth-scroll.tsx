"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Single Lenis provider. Off below 768px and under prefers-reduced-motion. */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    if (reduced || small) return;

    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -80 } });
    return () => lenis.destroy();
  }, []);

  return null;
}
