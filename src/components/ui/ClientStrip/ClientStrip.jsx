import { CLIENTS } from "@/content/testimonials";
import "./ClientStrip.css";

/* "trusted by": the label held still, the clients running past it in an
   endless line, each with its logo (or, until there is one, its initial
   in a small disc). CSS only: two copies of the list end to end, moved by
   exactly one copy and repeated, so the loop has no seam. It rests under
   the pointer so a name can be read, stops off screen (WhatWeDo's
   .is-idle) and stands still under reduced motion. Screen readers get the
   first copy only. */
function Client({ client }) {
  return (
    <li className="client-strip-item">
      {client.logo ? (
        <img className="client-strip-logo" src={client.logo} alt="" loading="lazy" />
      ) : (
        <span className="client-strip-mono" aria-hidden="true">
          {client.name.charAt(0)}
        </span>
      )}
      <span>{client.name}</span>
    </li>
  );
}

export default function ClientStrip() {
  return (
    <div className="client-strip">
      <p className="label client-strip-label" id="clients-label">
        trusted by
      </p>
      <div className="client-strip-window">
        <div className="client-strip-track">
          <ul className="client-strip-names" aria-labelledby="clients-label">
            {CLIENTS.map((c) => (
              <Client key={c.name} client={c} />
            ))}
          </ul>
          <ul className="client-strip-names" aria-hidden="true">
            {CLIENTS.map((c) => (
              <Client key={c.name} client={c} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
