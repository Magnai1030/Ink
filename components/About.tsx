export default function About() {
  return (
    <section className="section about" id="about">
      {/* Faint ink wash art in back */}
      <svg className="about-art" viewBox="0 0 400 800" aria-hidden="true">
        <g filter="url(#inkbleed)" fill="#0a0a0a">
          <path
            d="M200 100 C 180 200, 160 300, 200 400 C 240 500, 260 600, 200 700"
            stroke="#0a0a0a"
            strokeWidth={60}
            fill="none"
            strokeLinecap="round"
            opacity={0.4}
          />
          <circle cx={200} cy={80} r={24} opacity={0.6} />
        </g>
      </svg>

      <div className="section-inner">
        <div className="section-head reveal">
          <div className="section-num">
            02 / philosophy<div className="bar" />
          </div>
          <h2 className="section-title">
            <em>Ma</em>, the space <br />
            between marks <span className="jp">間</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-col reveal">
            <h3>
              <span className="drop">墨</span>A brush holds only what it needs to hold.
            </h3>
            <p>
              I design and build software the same way — one deliberate gesture at a time, trusting
              that negative space carries meaning. My favourite interfaces feel like{" "}
              <em>a single breath</em>: inevitable, quiet, and fully committed.
            </p>
            <p>
              For ten years I&apos;ve shipped tools at the intersection of typography, local-first
              data, and calm interaction. I care about latency under 16ms, about kerning at 11pt,
              about <em>the sound a confirmation makes</em>, about what happens when the network
              goes out.
            </p>
            <p>
              Currently based in Tokyo. Available for a small number of collaborations in 2026 —
              studios, teams of one, or quiet founders.
            </p>
          </div>

          <div className="about-col reveal reveal-d2">
            <div className="philosophy">
              <div className="philosophy-item">
                <div className="kanji-big">間</div>
                <div>
                  <div className="label">Ma · negative space</div>
                  <em>What is removed</em> is what lets the remaining shape breathe. Ship less,
                  more precisely.
                </div>
              </div>
              <div className="philosophy-item">
                <div className="kanji-big">渋</div>
                <div>
                  <div className="label">Shibui · understated beauty</div>
                  Restraint is not austerity. A good tool gets out of the way, but{" "}
                  <em>rewards long attention</em>.
                </div>
              </div>
              <div className="philosophy-item">
                <div className="kanji-big">幽</div>
                <div>
                  <div className="label">Yūgen · subtle depth</div>
                  Interfaces should imply more than they say. Leave room for the user to{" "}
                  <em>discover their own meaning</em>.
                </div>
              </div>
              <div className="philosophy-item">
                <div className="kanji-big">侘</div>
                <div>
                  <div className="label">Wabi · the honest imperfect</div>
                  Software weathers. Let it show the wear of use — error states, partial states,
                  real files with real histories.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
