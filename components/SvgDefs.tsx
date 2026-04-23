export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={4} />
          <feDisplacementMap in="SourceGraphic" scale={3} />
        </filter>
        <filter id="inkbleed">
          <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves={3} seed={2} />
          <feDisplacementMap in="SourceGraphic" scale={6} />
          <feGaussianBlur stdDeviation={0.4} />
        </filter>
        <filter id="mist-blur">
          <feGaussianBlur stdDeviation={2} />
        </filter>
        <filter id="paper-texture">
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves={2} />
          <feColorMatrix values="0 0 0 0 .04  0 0 0 0 .04  0 0 0 0 .04  0 0 0 .15 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
