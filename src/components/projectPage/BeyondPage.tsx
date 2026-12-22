import { useCallback, useState } from "react";
import Lightbox from "../lightbox/Lightbox";
import { beyond, projects, type Project, type Shot } from "../../data/profile";
import { imageSize } from "../../utils/imageSize";
import "./projectPage.scss";
import "./beyondPage.scss";

/*
  BEYOND: custom case study for the magazine project.
  Content and real page images come from `beyond` in data/profile.ts.
*/

const { cover, backCover, spreadTradition, contents, spreads, pages, typeRoles, hierarchy, process } = beyond;

type ZoomProps = { shot: Shot; onOpen: (s: Shot) => void; eager?: boolean };

const Zoom = ({ shot, onOpen, eager = false }: ZoomProps) => (
  <button className="by-zoom" onClick={() => onOpen(shot)} aria-label={`Enlarge: ${shot.alt}`} data-cursor="zoom">
    <img src={shot.src} alt={shot.alt} {...imageSize(shot.src)} loading={eager ? "eager" : "lazy"} decoding="async" />
  </button>
);

const BeyondPage = ({ project: p }: { project: Project }) => {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const [open, setOpen] = useState<Shot | null>(null);

  const close = useCallback(() => setOpen(null), []);

  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <article className="by">
      {/* ── 1. Hero: the cover ───────────────────────────────── */}
      <header className="by-hero">
        <div className="splash by-splash" aria-hidden="true" />
        <div className="by-hero-text">
          <a className="pj-back" href="#work">
            ← all work
          </a>
          <div className="pj-kicker">
            <span className="label-chip lc-plum">Editorial design</span>
            <span className="label-chip lc-sage">Magazine publication</span>
          </div>
          <h1 className="by-title split">
            <span className="ch">B</span><span className="ch">E</span><span className="ch">Y</span>
            <span className="ch">O</span><span className="ch">N</span><span className="ch">D</span>
          </h1>
          <p className="by-sub serif reveal">An Exploration of Culture, Style &amp; Everyday Stories</p>

          <div className="by-id reveal">
            <span className="by-id-tiles">
              <span className="by-id-tile ps">Ps</span>
              <span className="by-id-tile">Id</span>
            </span>
            <p>
              <b>Adobe Photoshop and InDesign</b>
              The cover in Photoshop; every grid, type style, spread and the final print file in InDesign.
            </p>
          </div>

          <dl className="pj-meta by-meta reveal">
            <div><dt>category</dt><dd>Editorial design / Magazine publication</dd></div>
            <div><dt>software</dt><dd>Adobe Photoshop, Adobe InDesign</dd></div>
          </dl>
        </div>

        <div className="by-cover-stack">
          <div className="by-back reveal-img" data-speed="0.06">
            <Zoom onOpen={setOpen} shot={{ src: backCover, alt: "BEYOND back cover: this is where the story begins" }} eager />
          </div>
          <div className="by-front reveal-img">
            <Zoom onOpen={setOpen} shot={{ src: cover, alt: "BEYOND magazine cover, Issue 01, December 2026" }} eager />
          </div>
          <div className="tape by-tape" />
          <span className="hand by-note">front &amp; back cover ↘</span>
        </div>
      </header>

      {/* ── 2. Introduction ──────────────────────────────────── */}
      <section className="by-intro">
        <div className="by-intro-copy reveal">
          <h2 className="by-h2">
            about <span className="serif">the issue</span>
          </h2>
          <p className="by-lead">
            BEYOND is an independent fashion and lifestyle magazine about the
            things we pass every day and rarely stop to look at.
          </p>
          <p>
            The first issue moves between fashion, culture, food, craft and
            travel. Each story gets its own colour world and layout personality,
            while a shared type system and grid hold the magazine together, so
            turning the page feels like stepping into a new place without
            leaving the same publication.
          </p>
          <p>
            The creative intent was to treat tradition as something living:
            an old saree becomes a skirt, a lac bangle becomes a story about
            family, and a city becomes a set of small discoveries.
          </p>
          <p className="fine-dark">Several pieces are shown as double-page spreads, two facing pages designed to be read together across the fold.</p>
        </div>
        <nav className="by-toc reveal" aria-label="In this issue">
          <h3>in this issue</h3>
          <ol>
            {contents.map((c, i) => (
              <li key={c.title}>
                <button onClick={() => jump(c.id)}>
                  <span className="by-toc-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="by-toc-k">{c.kicker}</span>
                  <b>{c.title}</b>
                  <i>{c.note}</i>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* ── 3. Visual direction ─────────────────────────────── */}
      <section className="by-sec by-visual">
        <div className="by-sec-head reveal">
          <span className="label-chip">01 · visual direction</span>
          <h2 className="by-h2">
            the <span className="serif">typography</span>
          </h2>
        </div>

        <div className="by-type">
          {typeRoles.map((t) => (
            <figure key={t.role} className={`by-type-card ${t.cls} reveal`}>
              <Zoom onOpen={setOpen} shot={t} />
              <figcaption>
                <b>{t.role}</b>
                {t.note}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 4. Editorial design ─────────────────────────────── */}
      <section className="by-sec by-editorial">
        <div className="by-sec-head reveal">
          <span className="label-chip lc-sage">02 · editorial design</span>
          <h2 className="by-h2">
            grids &amp; <span className="serif">hierarchy</span>
          </h2>
          <p>
            Reading order on the cover-story spread: a headline big enough to
            break across the photograph, a short deck, body copy in narrow
            columns, a pull quote, and image frames that anchor each corner.
          </p>
        </div>
        <figure className="by-anno reveal">
          <div className="by-anno-img">
            <img src={spreadTradition} {...imageSize(spreadTradition)} alt="Cover story spread annotated with its typographic hierarchy" loading="lazy" decoding="async" />
            {hierarchy.map((h) => (
              <span key={h.n} className="by-pin" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                {h.n}
              </span>
            ))}
          </div>
          <figcaption>
            <ol className="by-legend">
              {hierarchy.map((h) => (
                <li key={h.n}>
                  <span>{h.n}</span>
                  {h.label}
                </li>
              ))}
            </ol>
          </figcaption>
        </figure>
      </section>

      {/* ── 5. Magazine showcase ────────────────────────────── */}
      <section className="by-show" id="by-showcase">
        <div className="by-show-head reveal">
          <span className="label-chip lc-plum">03 · magazine showcase</span>
          <h2 className="by-big">
            inside <span className="serif">the issue</span>
          </h2>
        </div>

        {spreads.map((s, i) => (
          <figure key={s.id} id={s.id} className={`by-spread ${i % 2 ? "rt" : "lt"}`}>
            <div className="by-spread-img reveal-img">
              <Zoom onOpen={setOpen} shot={{ src: s.src, alt: `BEYOND double-page spread: ${s.title}` }} />
              <span className="by-fold" aria-hidden="true" />
            </div>
            <figcaption className="reveal">
              <span className="by-cap-k">{s.kicker} · double-page spread</span>
              <b>{s.title}</b>
              <p>{s.text}</p>
            </figcaption>
          </figure>
        ))}

        <div className="by-pages" id="by-pages">
          <h3 className="by-h3 light reveal">single pages</h3>
          <div className="by-fan">
            {pages.map((pg, i) => (
              <figure key={pg.label} className={`by-page pg${i + 1} reveal-img`}>
                <Zoom onOpen={setOpen} shot={pg} />
                <figcaption>{pg.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Design process ───────────────────────────────── */}
      <section className="by-sec by-process">
        <div className="by-sec-head reveal">
          <span className="label-chip">04 · design process</span>
          <h2 className="by-h2">
            from idea <span className="serif">to print</span>
          </h2>
        </div>
        <ol className="by-steps reveal">
          {process.map(([t, d]) => (
            <li key={t}>
              <b>{t}</b>
              <span>{d}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 7. Final presentation ───────────────────────────── */}
      <section className="by-final">
        <h2 className="by-big">
          final <span className="serif">presentation</span>
        </h2>
        <div className="by-final-grid">
          <figure className="bf3 reveal-img">
            <Zoom onOpen={setOpen} shot={{ src: cover, alt: "BEYOND front cover" }} />
            <figcaption>front</figcaption>
          </figure>
          <figure className="bf4 reveal-img">
            <Zoom onOpen={setOpen} shot={{ src: backCover, alt: "BEYOND back cover" }} />
            <figcaption>back</figcaption>
          </figure>
        </div>
        <div className="by-closing reveal">
          <span className="by-id-tiles">
            <span className="by-id-tile big ps">Ps</span>
            <span className="by-id-tile big">Id</span>
          </span>
          <p>
            The cover was made in <b>Adobe Photoshop</b>. The inside pages were
            designed in <b>Adobe InDesign</b>, from first grid to final export:
            master pages, columns, type styles, image frames and the print-ready PDF.
          </p>
        </div>
      </section>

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

export default BeyondPage;
