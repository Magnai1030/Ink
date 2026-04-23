import { journalEntries } from "@/lib/data";

export default function Journal() {
  return (
    <section className="section journal" id="journal">
      <div className="section-inner">
        <div className="section-head reveal">
          <div className="section-num">
            04 / journal<div className="bar" />
          </div>
          <h2 className="section-title">
            <em>Writings</em> &amp; <br />
            wanderings <span className="jp">随筆</span>
          </h2>
        </div>

        <div className="journal-list">
          {journalEntries.map((entry, i) => {
            const delayClass = i === 0 ? "" : ` reveal-d${i}`;
            return (
              <article key={i} className={`entry reveal${delayClass}`}>
                <div className="entry-meta">
                  <span>{entry.meta}</span>
                  <span>{entry.date}</span>
                </div>
                <h3 className="entry-title">
                  {entry.titleParts.pre}
                  <em>{entry.titleParts.em}</em>
                  {entry.titleParts.post}
                </h3>
                <p className="entry-excerpt">
                  {entry.excerptParts.pre}
                  <em>{entry.excerptParts.em}</em>
                  {entry.excerptParts.post}
                </p>
                <span className="entry-more">{entry.cta}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
