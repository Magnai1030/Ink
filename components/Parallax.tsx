"use client";

import { useEffect } from "react";

type ParallaxItem = {
  el: HTMLElement;
  speedY: number;
  speedX: number;
  rotRate: number;
  baseRot: number;
};

export default function Parallax() {
  useEffect(() => {
    const items: ParallaxItem[] = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    ).map((el) => {
      const baseRotMatch = (el.style.transform || "").match(/rotate\(([-\d.]+)deg\)/);
      const baseRot = baseRotMatch ? parseFloat(baseRotMatch[1]) : 0;
      return {
        el,
        speedY: parseFloat(el.dataset.parallax || "0") || 0,
        speedX: parseFloat(el.dataset.parallaxX || "0") || 0,
        rotRate: parseFloat(el.dataset.parallaxRot || "0") || 0,
        baseRot,
      };
    });

    let lastY = -1;
    let rafId = 0;

    const run = () => {
      const y = window.scrollY;
      if (y === lastY) {
        rafId = requestAnimationFrame(run);
        return;
      }
      lastY = y;
      for (const p of items) {
        const offset = y;
        const ty = offset * p.speedY;
        const tx = offset * p.speedX;
        const rot = p.baseRot + offset * p.rotRate;
        p.el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
      }
      rafId = requestAnimationFrame(run);
    };

    rafId = requestAnimationFrame(run);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return null;
}
