"use client";

import { useEffect, useRef } from "react";

export default function Splash() {
  const splashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const splash = splashRef.current;
    if (!splash) return;

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add("gone");
      document.body.classList.remove("loading");
      document.body.classList.add("loaded");
      window.setTimeout(() => {
        try {
          splash.remove();
        } catch {}
      }, 1100);
    };

    const autoTimer = window.setTimeout(dismiss, 2600);

    // Allow tap/click/scroll to dismiss after the ink has landed
    const enableEarlyDismiss = window.setTimeout(() => {
      const fast = () => dismiss();
      window.addEventListener("click", fast, { once: true });
      window.addEventListener("keydown", fast, { once: true });
      window.addEventListener("wheel", fast, { once: true, passive: true });
      window.addEventListener("touchstart", fast, { once: true, passive: true });
    }, 1800);

    return () => {
      window.clearTimeout(autoTimer);
      window.clearTimeout(enableEarlyDismiss);
    };
  }, []);

  return (
    <div className="splash" id="splash" ref={splashRef} aria-hidden="true">
      <div className="splash-corners">
        <span className="splash-corner tl" />
        <span className="splash-corner tr" />
        <span className="splash-corner bl" />
        <span className="splash-corner br" />
      </div>
      <div className="splash-inner">
        <div className="splash-mark">
          <div className="splash-ink" />
          <div className="splash-kanji">墨</div>
          <div className="splash-seal">青</div>
        </div>
        <div className="splash-meta">
          <span className="line" />
          <span>Batmagnai Munkhnasan · 青木</span>
          <span className="line" />
        </div>
      </div>
      <div className="splash-bar" />
    </div>
  );
}
