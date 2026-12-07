"use client";

import { useEffect, useRef } from "react";
import { createSilk, readColors } from "@/lib/silk";
import type { Tone } from "@/lib/resume";

// Every swatch shares one offscreen WebGL context and keeps a single still frame.
let shared: { canvas: HTMLCanvasElement; draw: ReturnType<typeof createSilk> } | undefined;

function renderer() {
  if (!shared) {
    const canvas = document.createElement("canvas");
    shared = { canvas, draw: createSilk(canvas) };
  }
  return shared;
}

export function Swatch({ tone, seed, scale = 1.5 }: { tone: Tone; seed: number; scale?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let near = false;

    const paint = () => {
      const { canvas, draw } = renderer();
      const ctx = el.getContext("2d");
      if (!near || !draw || !ctx || !el.clientWidth) return;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const width = Math.round(el.clientWidth * dpr);
      const height = Math.round(el.clientHeight * dpr);
      if (el.width === width && el.height === height) return;
      draw({ width, height, time: 0, seed, scale, pointer: [9, 9], press: 0, colors: readColors(el) });
      el.width = width;
      el.height = height;
      ctx.drawImage(canvas, 0, 0);
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        near ||= entry.isIntersecting;
        paint();
      },
      { rootMargin: "400px" },
    );
    seen.observe(el);
    const sized = new ResizeObserver(paint);
    sized.observe(el);
    return () => {
      seen.disconnect();
      sized.disconnect();
    };
  }, [seed, scale]);

  return <canvas ref={ref} className={`swatch ${tone}`} aria-hidden="true" />;
}
