import { skills } from "@/lib/data";

export default function Arsenal() {
  return (
    <section className="section arsenal" id="arsenal">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="section-num">
            03 / arsenal<div className="bar" />
          </div>
          <h2 className="section-title">
            <em>Tools</em> I reach for, <br />
            used daily <span className="jp">道具</span>
          </h2>
        </div>

        <div className="arsenal-grid">
          {skills.map((s, i) => {
            const delayClass = i % 4 === 0 ? "" : ` reveal-d${i % 4}`;
            return (
              <div key={s.num} className={`skill reveal${delayClass}`}>
                <span className="skill-num">{s.num}</span>
                <div className="skill-kanji">{s.kanji}</div>
                <div>
                  <div className="skill-cat">{s.category}</div>
                  <div className="skill-name">{s.name}</div>
                  <div className="skill-list">{s.list}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
