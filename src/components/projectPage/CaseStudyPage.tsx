import { useCallback, useState } from "react";
import Burst from "../decor/Burst";
import SplitText from "../decor/SplitText";
import Lightbox, { type LightboxImage } from "../lightbox/Lightbox";
import { caseStudies, projects, type CaseBlock, type CaseImage, type Project } from "../../data/profile";
import { imageSize } from "../../utils/imageSize";
import "./projectPage.scss";
import "./caseStudyPage.scss";

/*
  Data-driven case-study page. All text and images come from
  `caseStudies[slug]` in data/profile.ts, so a new project is just new data.
*/

const tagClass = (t: string) => `cs-tag t-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`;

interface FigureProps {
  im: CaseImage;
  onOpen: (i: LightboxImage) => void;
  eager?: boolean;
  /** Decoration that sits behind the image */
  children?: React.ReactNode;
}

const Figure = ({ im, onOpen, eager = false, children }: FigureProps) => {
  const size = imageSize(im.src);
  return (
  <figure className="cs-fig reveal-img" style={{ "--w": size.width, "--h": size.height } as React.CSSProperties}>
    {children}
    <button
      className="cs-zoom"
      onClick={() => onOpen({ src: im.src, alt: im.alt, caption: im.caption })}
      aria-label={`Enlarge: ${im.alt}`}
      data-cursor="zoom"
    >
      <img src={im.src} alt={im.alt} {...size} loading={eager ? "eager" : "lazy"} decoding="async" />
    </button>
    {(im.tags?.length || im.caption) && (
      <figcaption>
        {im.caption && <span>{im.caption}</span>}
        {im.tags?.map((t) => (
          <b key={t} className={tagClass(t)}>
            {t === "Adobe Illustrator" ? "Made in Adobe Illustrator" : t}
          </b>
        ))}
      </figcaption>
    )}
  </figure>
  );
};

const Heading = ({ title, em }: { title: string; em?: string }) => (
  <h2 className="cs-h">
    {title} {em && <span className="serif">{em}</span>}
  </h2>
);

const Block = ({ b, onOpen }: { b: CaseBlock; onOpen: (i: LightboxImage) => void }) => {
  switch (b.kind) {
    case "chapter":
      return (
        <header className="cs-chapter">
          <span className="cs-chapter-n">{b.n}</span>
          <h2>
            {b.title} <em>{b.em}</em>
          </h2>
          <p className="hand">{b.text}</p>
        </header>
      );
    case "text":
      return (
        <section className="cs-block cs-text">
          <Heading title={b.title} em={b.em} />
          <div className="cs-body reveal">
            {b.paras?.map((p) => <p key={p}>{p}</p>)}
            {b.bullets && (
              <ul className="cs-bullets">
                {b.bullets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
            {b.chips && (
              <div className="cs-chips">
                {b.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            )}
          </div>
        </section>
      );
    case "gallery":
      return (
        <section className={`cs-block cs-gallery g-${b.layout}`}>
          {b.title && <Heading title={b.title} em={b.em} />}
          {b.note && <p className="cs-note reveal">{b.note}</p>}
          <div className="cs-grid">
            {b.images.map((im) => (
              <Figure key={im.src + (im.caption ?? "")} im={im} onOpen={onOpen} />
            ))}
          </div>
        </section>
      );
    case "keys":
      return (
        <section className="cs-block cs-keys">
          <Heading title={b.title} em={b.em} />
          <ol className="reveal">
            {b.items.map(([k, v]) => (
              <li key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </li>
            ))}
          </ol>
        </section>
      );
    case "specs":
      return (
        <section className="cs-block cs-specs">
          <Heading title={b.title} em={b.em} />
          <div className="cs-spec-groups reveal">
            {b.groups.map((g) => (
              <dl key={g.label}>
                <dt className="cs-spec-label">{g.label}</dt>
                {g.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>
        </section>
      );
    case "palette":
      return (
        <section className="cs-block cs-palette">
          <Heading title={b.title} em={b.em} />
          <div className="swatches reveal">
            {b.swatches.map(([hex, name, note]) => (
              <div key={hex + name} className="cs-sw">
                <span style={{ background: hex }} />
                <b>{name}</b>
                <small>{note ?? hex}</small>
              </div>
            ))}
          </div>
        </section>
      );
  }
};

const CaseStudyPage = ({ project: p }: { project: Project }) => {
  const cs = caseStudies[p.slug];
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const [open, setOpen] = useState<LightboxImage | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <article className="pj cs">
      <header className="pj-hero cs-hero">
        <div
          className="splash splash-a"
          aria-hidden="true"
          style={{ left: "35%", top: 0, background: `radial-gradient(closest-side,${p.hoverColor} 0 40%,transparent)` }}
        />
        <a className="pj-back" href="#work">
          ← all work
        </a>
        <div className="pj-kicker">
          {cs.kicker.map((k, i) => (
            <span
              key={k}
              className={`label-chip${i === 0 ? " lc-plum" : i === 1 ? " lc-sage" : ""}`}
              style={i === 2 ? { background: "var(--pink-d)" } : undefined}
            >
              {k}
            </span>
          ))}
        </div>
        <h1 className="pj-title split">
          <SplitText text={p.title} /> <em>{p.em}</em>
        </h1>
        <p className="pj-intro reveal">{cs.summary}</p>
        <dl className="pj-meta reveal">
          {cs.meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="cs-cover">
        <Figure im={cs.hero} onOpen={setOpen} eager>
          <Burst className="spin" seed={p.slug} points={14} inner={0.55} fill={p.stickerColor} />
        </Figure>
      </div>

      <div className="cs-blocks">
        {cs.blocks.map((b, i) => (
          <Block key={i} b={b} onOpen={setOpen} />
        ))}
      </div>

      <a className="next" href={`#work-${next.slug}`} data-cursor="next">
        <span>next project →</span>
        <b>
          {next.title} {next.em}
        </b>
      </a>

      <Lightbox image={open} onClose={close} />
    </article>
  );
};

export default CaseStudyPage;
