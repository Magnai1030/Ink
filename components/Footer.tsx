export default function Footer() {
  return (
    <footer>
      <div>
        © 2026 Batmagnai Munkhnasan <span className="dot" /> Tokyo / 東京
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <span>
          Hand-set in Cormorant &amp; Noto Serif JP <span className="dot" /> No trackers
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span>Ver. 2.6 · Spring</span>
        <span
          className="hanko footer-mark"
          data-parallax="-0.1"
          style={{
            position: "relative",
            top: "auto",
            right: "auto",
            bottom: "auto",
            left: "auto",
          }}
        >
          印
        </span>
      </div>
    </footer>
  );
}
