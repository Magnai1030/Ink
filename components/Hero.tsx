"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* Ink artwork layers */}
      <div className="hero-art">
        <div
          className="pine art-placeholder relative object-contain"
          aria-hidden="true"
          // data-label="pine branch"
          data-parallax="-0.18"
          data-parallax-x="0.04"
        >
          <Image src={"/assets/ic_branch.png"} alt="branch" unoptimized loading="eager" fill className="object-contain"/>
        </div>
        <div
          className="mountains art-placeholder"
          aria-hidden="true"
          data-label="mountain mist"
          data-parallax="0.12"
        />
        <div className="mist" data-parallax="0.05" />
      </div>

      {/* Bottom-left corner stamp */}
      <div
        className="hanko br"
        aria-label="secondary seal"
        data-parallax="-0.28"
        data-parallax-rot="-0.02"
      >
        墨
      </div>

      {/* Top-right hanko seal */}
      <div
        className="hanko tl"
        aria-label="signature seal"
        data-parallax="-0.22"
        data-parallax-rot="0.015"
      >
        青
      </div>

      <div className="hero-inner">
        <div className="meta-top reveal">
          <div>墨 · INK AND PIXELS · EST. 2014</div>
          <div>N 35.6762° E 139.6503° · TOKYO</div>
        </div>

        <h1 className="reveal reveal-d1">
          <span className="brush-reveal">Quiet</span>
          <br />
          <em>code,</em>
          <br />
          <span className="accent">loud</span> <span className="jp">墨跡</span>
          <br />
          <span className="brush-reveal">intent.</span>
        </h1>

        <div className="hero-sub reveal reveal-d2">
          <p>
            <em>Batmagnai Munkhnasan</em> — a developer &amp; interface designer drawing restrained software
            the way a brush draws breath. Currently building instruments for thought at{" "}
            <em>Kōan Labs</em>, previously at Stripe &amp; Kyoto University HCI.
          </p>
          <div className="hero-cta">
            <button
              className="btn"
              type="button"
              onClick={() =>
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>View the work</span>
              <span className="arrow" />
            </button>
          </div>
        </div>
      </div>

      <div className="scroll-ind">下へ · scroll</div>
    </section>
  );
}
