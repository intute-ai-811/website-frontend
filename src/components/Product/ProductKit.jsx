// Building blocks shared by the product, automation and hub pages.
// Plain markup (no entrance animations) so prerendered HTML is fully visible
// to crawlers and to visitors before JavaScript loads.
import { Link } from "react-router-dom";
import "./product.css";

export const PLAY_2W = "https://play.google.com/store/apps/details?id=com.myproject.twowheeler";
export const PLAY_3W = "https://play.google.com/store/apps/details?id=com.myproject.delta3w";

export function Page({ children }) {
  return <main className="pp-page">{children}</main>;
}

export function Hero({ eyebrow, title, lead, image, imageAlt, badges, actions }) {
  return (
    <section className="pp-hero">
      <div className={`pp-wrap pp-hero-grid${image ? "" : " pp-hero-text-only"}`}>
        <div>
          {eyebrow && <span className="pp-eyebrow">{eyebrow}</span>}
          <h1 className="pp-h1">{title}</h1>
          {lead && <p className="pp-lead">{lead}</p>}
          {badges && (
            <ul className="pp-badges">
              {badges.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {actions && <div className="pp-actions">{actions}</div>}
        </div>
        {image && (
          <div className="pp-hero-media">
            <img src={image} alt={imageAlt} width="1200" height="675" fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({ id, eyebrow, title, lead, tint, children }) {
  return (
    <section id={id} className={`pp-section${tint ? " pp-section-tint" : ""}`}>
      <div className="pp-wrap">
        {(eyebrow || title || lead) && (
          <div className="pp-section-head">
            {eyebrow && <span className="pp-eyebrow">{eyebrow}</span>}
            {title && <h2 className="pp-h2">{title}</h2>}
            {lead && <p className="pp-lead">{lead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Cards({ items, cols = 3, numbered }) {
  return (
    <div className={`pp-grid pp-grid-${cols}`}>
      {items.map((it, i) => (
        <div className="pp-card" key={it.title}>
          {numbered && <span className="pp-card-num">{i + 1}</span>}
          {it.kicker && <span className="pp-card-kicker">{it.kicker}</span>}
          <h3 className="pp-h3">{it.title}</h3>
          {it.text && <p>{it.text}</p>}
        </div>
      ))}
    </div>
  );
}

export function LinkCards({ items, cols = 3 }) {
  return (
    <div className={`pp-grid pp-grid-${cols}`}>
      {items.map((it) => (
        <Link className="pp-card pp-card-link" to={it.to} key={it.to}>
          {it.image && (
            <div className="pp-card-img">
              <img src={it.image} alt={it.imageAlt || ""} loading="lazy" decoding="async" width="1200" height="675" />
            </div>
          )}
          <div className="pp-card-body">
            {it.kicker && <span className="pp-card-kicker">{it.kicker}</span>}
            <h3 className="pp-h3">{it.title}</h3>
            {it.text && <p>{it.text}</p>}
            <span className="pp-card-more">{it.more || "Learn more"} →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Shot({ src, alt, caption, width = 1280, height = 800 }) {
  return (
    <figure className="pp-shot">
      <div className="pp-shot-frame">
        <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function SpecTable({ rows, head, caption }) {
  return (
    <div className="pp-table-wrap">
      <table className="pp-table">
        {caption && <caption className="visually-hidden">{caption}</caption>}
        {head && (
          <thead>
            <tr>
              {head.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map(([label, ...vals]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {vals.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Flow({ steps }) {
  return (
    <div className="pp-flow">
      {steps.map((s, i) => (
        <div className="pp-card" key={s.title}>
          <span className="pp-card-num">{i + 1}</span>
          <h3 className="pp-h3">{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  );
}

export function List({ items }) {
  return (
    <ul className="pp-list">
      {items.map((it) =>
        typeof it === "string" ? (
          <li key={it}>{it}</li>
        ) : (
          <li key={it.title}>
            <strong>{it.title}:</strong> {it.text}
          </li>
        ),
      )}
    </ul>
  );
}

// interest is passed to the contact form so the enquiry arrives pre-labelled.
export function Cta({ title, text, interest, label = "Talk to us" }) {
  const to = interest ? `/contact?interest=${encodeURIComponent(interest)}` : "/contact";
  return (
    <section className="pp-cta">
      <div className="pp-wrap">
        <div className="pp-cta-box">
          <div>
            <h2 className="pp-h2">{title}</h2>
            {text && <p className="pp-lead">{text}</p>}
          </div>
          <div className="pp-actions">
            <Link className="pp-btn pp-btn-primary" to={to}>
              {label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StoreLinks() {
  return (
    <div className="pp-store">
      <a className="pp-btn pp-btn-ghost" href={PLAY_2W} target="_blank" rel="noopener noreferrer">
        VeloConnect 2W on Google Play
      </a>
      <a className="pp-btn pp-btn-ghost" href={PLAY_3W} target="_blank" rel="noopener noreferrer">
        VeloConnect 3W on Google Play
      </a>
    </div>
  );
}
