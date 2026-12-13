import React from "react";
import { Link } from "react-router-dom";
import { withSlash } from "../utils/withSlash";
import useSEO from "../hooks/useSEO";
import { trackNewsletterClick, CLICK_SOURCES } from "../utils/analytics";
import { newsletterUrl } from "../components/NewsletterCta";
import { GUIDES } from "../data/guides";

// ── Guide pages (added 2026-10-03) ─────────────────────────────
// One component renders every guide in src/data/guides.js. The text lives
// only in that data file, which scripts/prerender.mjs also reads, so the
// crawler HTML and this page always say the same thing.
//
// Styling follows About.jsx: Bebas headline, DM Sans body, solid white
// text (no muted grays), amber links.
//
// 2026-12-13: renders the h2, table and faq blocks and the "Updated" line
// added to guides.js. prerender.mjs renders the same blocks for crawlers.

const AMBER = "#f59e0b";

// utm_medium=guide separates guide-page signups in beehiiv.
const NEWSLETTER_URL = newsletterUrl("guide");

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0a0f",
    paddingBottom: "5rem",
    color: "#fff",
  },
  hero: {
    borderBottom: "1px solid rgba(245,158,11,0.2)",
    padding: "4rem 1.5rem 2.5rem",
  },
  heroInner: {
    maxWidth: "672px",
    margin: "0 auto",
  },
  kicker: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.75rem",
    letterSpacing: "0.15em",
    color: AMBER,
    textTransform: "uppercase",
    margin: "0 0 1rem",
  },
  h1: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "clamp(2.6rem, 8vw, 5rem)",
    color: "#fff",
    letterSpacing: "0.03em",
    lineHeight: 0.95,
    margin: 0,
  },
  body: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "2.5rem 1.5rem 0",
  },
  p: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "1.05rem",
    lineHeight: 1.75,
    color: "#fff",
    margin: "0 0 1.25rem",
  },
  lead: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "1.2rem",
    lineHeight: 1.65,
    color: "#fff",
    fontWeight: 500,
    margin: "0 0 1.5rem",
  },
  ul: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "1.05rem",
    lineHeight: 1.7,
    color: "#fff",
    margin: "0 0 1.5rem",
    paddingLeft: "1.25rem",
  },
  li: { margin: "0 0 0.6rem" },
  updated: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.8rem",
    letterSpacing: "0.05em",
    color: "#fff",
    margin: "1rem 0 0",
  },
  h2: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "clamp(1.8rem, 5vw, 2.4rem)",
    color: "#fff",
    letterSpacing: "0.03em",
    lineHeight: 1,
    margin: "2.5rem 0 1rem",
  },
  h3: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#fff",
    margin: "1.5rem 0 0.5rem",
  },
  tableWrap: {
    overflowX: "auto",
    margin: "0 0 1.5rem",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    lineHeight: 1.5,
    color: "#fff",
  },
  th: {
    textAlign: "left",
    verticalAlign: "top",
    padding: "0.65rem 0.75rem",
    borderBottom: "2px solid rgba(245,158,11,0.5)",
    color: AMBER,
    fontWeight: 700,
  },
  rowTh: {
    textAlign: "left",
    verticalAlign: "top",
    padding: "0.65rem 0.75rem",
    borderBottom: "1px solid rgba(245,158,11,0.2)",
    color: "#fff",
    fontWeight: 700,
  },
  td: {
    verticalAlign: "top",
    padding: "0.65rem 0.75rem",
    borderBottom: "1px solid rgba(245,158,11,0.2)",
    color: "#fff",
  },
  link: {
    color: AMBER,
    textDecoration: "underline",
    textUnderlineOffset: "3px",
  },
  cta: {
    display: "inline-block",
    marginTop: "1rem",
    background: AMBER,
    color: "#0a0a0f",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 700,
    fontSize: "0.95rem",
    padding: "0.8rem 1.4rem",
    borderRadius: "8px",
    textDecoration: "none",
  },
};

// Renders one "part": plain text, an internal link, or the newsletter link.
function Part({ part, slug }) {
  if (typeof part === "string") return part;
  if (part.newsletter) {
    return (
      <a
        href={NEWSLETTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={styles.link}
        // post_slug carries the guide slug here, so GA4 shows which guide
        // the signup click came from.
        onClick={() => trackNewsletterClick(CLICK_SOURCES.GUIDE_PAGE, slug)}
      >
        {part.text}
      </a>
    );
  }
  return (
    <Link to={withSlash(part.href)} style={styles.link}>
      {part.text}
    </Link>
  );
}

function Parts({ parts, slug }) {
  return parts.map((part, i) => <Part key={i} part={part} slug={slug} />);
}

// A real <table>: column headings in <thead>, and with rowHeaders the first
// cell of each row is a row heading. Wrapped so it scrolls on phones.
function GuideTable({ block }) {
  return (
    <div style={styles.tableWrap}>
      <table style={styles.table}>
        <thead>
          <tr>
            {block.columns.map((c, i) =>
              c ? (
                <th key={i} scope="col" style={styles.th}>
                  {c}
                </th>
              ) : (
                <td key={i} style={styles.th} />
              )
            )}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) =>
                i === 0 && block.rowHeaders ? (
                  <th key={i} scope="row" style={styles.rowTh}>
                    {cell}
                  </th>
                ) : (
                  <td key={i} style={styles.td}>
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GuidePage({ slug }) {
  const guide = GUIDES.find((g) => g.slug === slug);

  // SEO strings come from src/data/guides.js, the same values prerender.mjs
  // bakes into the static HTML.
  useSEO({
    title: guide ? guide.seoTitle : "Digging in the Sales Crates",
    description: guide ? guide.description : "",
  });

  if (!guide) return null;

  return (
    <div style={styles.page}>
      <header style={styles.hero}>
        <div style={styles.heroInner}>
          <p style={styles.kicker}>Crate Digging Guide</p>
          <h1 style={styles.h1}>{guide.title}</h1>
          {guide.updated && (
            <p style={styles.updated}>
              Updated{" "}
              {guide.dateModified ? (
                <time dateTime={guide.dateModified}>{guide.updated}</time>
              ) : (
                guide.updated
              )}
            </p>
          )}
        </div>
      </header>

      <main style={styles.body}>
        {guide.blocks.map((block, i) => {
          if (block.type === "ul") {
            return (
              <ul key={i} style={styles.ul}>
                {block.items.map((item, j) => (
                  <li key={j} style={styles.li}>
                    <Parts parts={item} slug={guide.slug} />
                  </li>
                ))}
              </ul>
            );
          }
          if (block.type === "h2") {
            return (
              <h2 key={i} style={styles.h2}>
                {block.text}
              </h2>
            );
          }
          if (block.type === "table") {
            return <GuideTable key={i} block={block} />;
          }
          if (block.type === "faq") {
            return (
              <React.Fragment key={i}>
                {block.items.map((item, j) => (
                  <React.Fragment key={j}>
                    <h3 style={styles.h3}>{item.q}</h3>
                    <p style={styles.p}>
                      <Parts parts={item.a} slug={guide.slug} />
                    </p>
                  </React.Fragment>
                ))}
              </React.Fragment>
            );
          }
          // The first paragraph is the answer, so it gets a little more weight.
          return (
            <p key={i} style={i === 0 ? styles.lead : styles.p}>
              <Parts parts={block.parts} slug={guide.slug} />
            </p>
          );
        })}

        <Link to={withSlash("/search")} style={styles.cta}>
          Start a search
        </Link>
      </main>
    </div>
  );
}
