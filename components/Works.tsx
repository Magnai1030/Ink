"use client";

import { MouseEvent, useRef } from "react";
import { works, previewSvgs } from "@/lib/data";

export default function Works() {
  const previewRef = useRef<HTMLDivElement>(null);
  const previewInnerRef = useRef<HTMLDivElement>(null);
  const lastKeyRef = useRef<string>("");

  const handleMove = (e: MouseEvent<HTMLAnchorElement>, key: string) => {
    const preview = previewRef.current;
    const inner = previewInnerRef.current;
    if (!preview || !inner) return;
    preview.classList.add("on");
    preview.style.left = e.clientX + "px";
    preview.style.top = e.clientY + "px";
    if (lastKeyRef.current !== key) {
      inner.innerHTML = previewSvgs[key] || "";
      lastKeyRef.current = key;
    }
  };

  const handleLeave = () => {
    previewRef.current?.classList.remove("on");
  };

  return (
    <section className="section works" id="work">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="section-num">
            01 / works<div className="bar" />
          </div>
          <h2 className="section-title">
            <em>Selected</em> work, <br />
            2021 — 2026 <span className="jp">作品</span>
          </h2>
        </div>

        <div className="works-list">
          {works.map((w) => (
            <a
              key={w.id}
              className="work reveal"
              data-preview={w.previewKey}
              href="#"
              onMouseMove={(e) => handleMove(e, w.previewKey)}
              onMouseLeave={handleLeave}
            >
              <div className="work-num">{w.num}</div>
              <div className="work-title">
                {w.title} <em>{w.emphasis}</em>
                <span className="jp">{w.jp}</span>
              </div>
              <div className="work-tags">
                {w.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="work-year">{w.year}</div>
              <div className="work-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M5 19 L19 5 M9 5 H19 V15" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* hover preview */}
      <div className="work-preview" id="workPreview" ref={previewRef}>
        <div className="work-preview-inner" id="workPreviewInner" ref={previewInnerRef} />
      </div>
    </section>
  );
}
