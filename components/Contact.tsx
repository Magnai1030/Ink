export default function Contact() {
  return (
    <section className="section contact" id="contact">
      {/* Large signature stamp, reveals on scroll */}
      <div
        className="hanko contact-stamp"
        aria-label="final seal"
        data-parallax="-0.12"
        data-parallax-rot="-0.015"
      >
        青木
      </div>

      <div className="contact-inner">
        <div className="contact-pre reveal">05 / contact · 連絡</div>
        <h2 className="reveal">
          Let&apos;s <em>make</em>
          <br />
          something <span className="accent">quiet</span>
          <br />
          together.
        </h2>

        <a className="contact-email reveal reveal-d1" href="mailto:hello@renaoki.jp">
          <span className="dot" />
          <span>hello@renaoki.jp</span>
        </a>

        <div className="contact-grid reveal reveal-d2">
          <div className="contact-cell">
            <div className="label">Location</div>
            <div className="val">
              Tokyo, JP
              <br />
              Available worldwide
            </div>
          </div>
          <div className="contact-cell">
            <div className="label">Booking</div>
            <div className="val">
              2 slots · Q3 2026
              <br />
              Studio &amp; founder work
            </div>
          </div>
          <div className="contact-cell">
            <div className="label">Elsewhere</div>
            <div className="val">
              <a href="#">are.na / renaoki</a>
              <br />
              <a href="#">github / renaoki</a>
              <br />
              <a href="#">read.cv / renaoki</a>
            </div>
          </div>
          <div className="contact-cell">
            <div className="label">Newsletter</div>
            <div className="val">
              Quarterly notes — 1,400 readers.
              <br />
              <a href="#">Subscribe →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
