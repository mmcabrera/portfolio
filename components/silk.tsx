"use client";

import { useEffect, useRef } from "react";
import { createSilk, readColors, type SilkColors } from "@/lib/silk";

/** Full-bleed animated silk for the hero. Falls back to a CSS gradient. */
export function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const draw = createSilk(canvas);
    if (!draw) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let colors = readColors(canvas);
    let target: SilkColors = colors;
    let raf = 0;
    let visible = true;
    let last = 0;
    let time = 12;
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, press: 0, tp: 0 };

    const ease = (a: SilkColors, b: SilkColors, k: number) => {
      const out = {} as SilkColors;
      for (const key of Object.keys(a) as (keyof SilkColors)[])
        out[key] = a[key].map((v, i) => v + (b[key][i] - v) * k) as SilkColors[typeof key];
      return out;
    };

    const render = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.25);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      draw({ width, height, time, seed: 2.4, scale: 1.7, pointer: [ptr.x, ptr.y], press: ptr.press, colors });
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt * 1.6;
      ptr.x += (ptr.tx - ptr.x) * 0.05;
      ptr.y += (ptr.ty - ptr.y) * 0.05;
      ptr.press += (ptr.tp - ptr.press) * 0.04;
      colors = ease(colors, target, 0.06);
      render();
      start();
    };

    const start = () => {
      if (!raf && visible && !still.matches) raf = requestAnimationFrame(tick);
    };

    const refresh = () => {
      target = readColors(canvas);
      if (still.matches) {
        colors = target;
        render();
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const m = Math.min(r.width, r.height);
      ptr.tx = ((e.clientX - r.left - r.width / 2) / m) * 1.7;
      ptr.ty = (-(e.clientY - r.top - r.height / 2) / m) * 1.7;
      ptr.tp = e.clientY < r.bottom ? 0.35 : 0;
    };

    const onMotion = () => {
      render();
      start();
    };

    const themes = new MutationObserver(refresh);
    themes.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    seen.observe(canvas);
    const sized = new ResizeObserver(render);
    sized.observe(canvas);
    addEventListener("pointermove", onMove, { passive: true });
    still.addEventListener("change", onMotion);

    render();
    start();

    return () => {
      cancelAnimationFrame(raf);
      visible = false;
      themes.disconnect();
      seen.disconnect();
      sized.disconnect();
      removeEventListener("pointermove", onMove);
      still.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
