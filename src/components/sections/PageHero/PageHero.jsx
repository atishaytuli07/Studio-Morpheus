import "./PageHero.css";

/* The opening of every page that is not home: the mono label, the title in
   the section-title voice at full size, its last full stop in the accent
   blue, then the lead and an optional row of facts.

   The title's lines rise out of their own masks as the page opens, one
   after another, and the rest follows a beat later. CSS only, transform
   and opacity; under reduced motion it is simply there. */
export default function PageHero({ label, lines, lead, meta }) {
  return (
    <header className="ph">
      <p className="label ph-label">{label}</p>

      <h1 className="ph-title">
        {lines.map((line, i) => {
          const last = i === lines.length - 1 && line.endsWith(".");
          return (
            <span className="ph-line" key={line}>
              <span className="ph-line-in" style={{ "--i": i }}>
                {last ? (
                  <>
                    {line.slice(0, -1)}
                    <span className="ph-dot">.</span>
                  </>
                ) : (
                  line
                )}
              </span>
              {/* the lines are blocks on screen; as text they need a space */}{" "}
            </span>
          );
        })}
      </h1>

      <div className="ph-foot" style={{ "--i": lines.length }}>
        <p className="ph-lead">{lead}</p>
        {meta && (
          <dl className="ph-meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </header>
  );
}
