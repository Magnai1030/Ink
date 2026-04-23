"use client";

import { useEffect, useState } from "react";

type TweakState = {
  seal: string;
  paper: string;
  ink: number;
  cursor: "on" | "off";
  mtn: "deep" | "light";
};

const DEFAULTS: TweakState = {
  seal: "#b22222",
  paper: "#f4f1ea",
  ink: 1,
  cursor: "on",
  mtn: "deep",
};

const SEAL_SWATCHES = ["#b22222", "#8b1a1a", "#d4541f", "#6b1e1e", "#0a0a0a"];
const PAPER_SWATCHES = ["#f4f1ea", "#ebe6d6", "#f7f5f0", "#eeeeee"];

const SEAL_LABELS: Record<string, string> = {
  "#b22222": "Vermilion",
  "#8b1a1a": "Oxblood",
  "#d4541f": "Orange",
  "#6b1e1e": "Deep",
  "#0a0a0a": "Ink",
};
const PAPER_LABELS: Record<string, string> = {
  "#f4f1ea": "Warm",
  "#ebe6d6": "Rice",
  "#f7f5f0": "Bone",
  "#eeeeee": "Cool",
};

export default function TweaksPanel() {
  const [state, setState] = useState<TweakState>(DEFAULTS);
  const [open, setOpen] = useState(false);

  // Activation: Shift+T toggles the panel (replacing the host-specific postMessage trigger).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey && (e.key === "T" || e.key === "t")) {
        // avoid firing in text inputs
        const t = e.target as HTMLElement | null;
        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Apply state to CSS variables and related DOM each render.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--seal", state.seal);
    root.style.setProperty("--paper", state.paper);
    const ink = `rgba(10,10,10,${Math.min(1, state.ink)})`;
    root.style.setProperty("--ink", ink);

    // cursor visibility
    const cursor = document.getElementById("inkCursor");
    if (cursor) cursor.style.display = state.cursor === "on" ? "block" : "none";

    // mountain opacity (there is no rendered mountains SVG here; left for parity if added)
    const mts = document.querySelectorAll(".mountains path");
    if (mts[2]) mts[2].setAttribute("opacity", state.mtn === "deep" ? ".45" : ".22");
    if (mts[1]) mts[1].setAttribute("opacity", state.mtn === "deep" ? ".25" : ".14");
    if (mts[0]) mts[0].setAttribute("opacity", state.mtn === "deep" ? ".12" : ".06");
  }, [state]);

  const update = (patch: Partial<TweakState>) => setState((s) => ({ ...s, ...patch }));

  return (
    <div className={`tweaks${open ? " on" : ""}`} id="tweaksPanel">
      <h4>
        Tweaks <span className="jp">調整</span>
      </h4>

      <div className="tweak">
        <label>
          Seal color <span>{SEAL_LABELS[state.seal] || "Custom"}</span>
        </label>
        <div className="swatches">
          {SEAL_SWATCHES.map((c) => (
            <div
              key={c}
              className={`swatch${state.seal === c ? " sel" : ""}`}
              style={{ background: c }}
              onClick={() => update({ seal: c })}
            />
          ))}
        </div>
      </div>

      <div className="tweak">
        <label>
          Paper tone <span>{PAPER_LABELS[state.paper] || "Custom"}</span>
        </label>
        <div className="swatches">
          {PAPER_SWATCHES.map((c) => (
            <div
              key={c}
              className={`swatch${state.paper === c ? " sel" : ""}`}
              style={{ background: c }}
              onClick={() => update({ paper: c })}
            />
          ))}
        </div>
      </div>

      <div className="tweak">
        <label>
          Ink density <span>{state.ink.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min={0.4}
          max={1.3}
          step={0.05}
          value={state.ink}
          onChange={(e) => update({ ink: parseFloat(e.target.value) })}
        />
      </div>

      <div className="tweak">
        <label>Ink cursor</label>
        <div className="toggle">
          <button
            type="button"
            className={state.cursor === "on" ? "on" : ""}
            onClick={() => update({ cursor: "on" })}
          >
            On
          </button>
          <button
            type="button"
            className={state.cursor === "off" ? "on" : ""}
            onClick={() => update({ cursor: "off" })}
          >
            Off
          </button>
        </div>
      </div>

      <div className="tweak">
        <label>Mountain horizon</label>
        <div className="toggle">
          <button
            type="button"
            className={state.mtn === "deep" ? "on" : ""}
            onClick={() => update({ mtn: "deep" })}
          >
            Deep
          </button>
          <button
            type="button"
            className={state.mtn === "light" ? "on" : ""}
            onClick={() => update({ mtn: "light" })}
          >
            Light
          </button>
        </div>
      </div>
    </div>
  );
}
