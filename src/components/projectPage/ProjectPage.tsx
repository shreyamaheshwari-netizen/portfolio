import Burst from "../decor/Burst";
import SplitText from "../decor/SplitText";
import Placeholder from "../placeholder/Placeholder";
import { projects, type Project } from "../../data/profile";
import "./projectPage.scss";

const steps = [
  ["Brief", "Reading the ask, finding the angle"],
  ["Research", "Archives, streets, references"],
  ["Ideate", "Thumbnails and moodboards"],
  ["Make", "Drafts, tests, mock-ups"],
  ["Refine", "Feedback, edits, final polish"],
];

const processShots = ["sketch 01", "draft layout", "test print", "mock-up", "feedback round"];
const mood = [
  ["m1", "moodboard"],
  ["m2", "reference"],
  ["m3", "texture"],
  ["m4", "swatch"],
  ["m5", "field photo"],
  ["m6", "trend note"],
];
const outcome = [
  ["o1", "final piece"],
  ["o2", "in context"],
  ["o3", "detail"],
  ["o4", "spread / series"],
];

/** Case-study page: brief → research → concept → process → outcome. */
const ProjectPage = ({ project: p }: { project: Project }) => {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const art = (label: string, seed: string, className = "", style?: React.CSSProperties) => (
    <Placeholder label={label} seed={p.slug + seed} palette={p.palette} className={className} style={style} />
  );

  return (
    <article className="pj">
      <header className="pj-hero">
        <div
          className="splash splash-a"
          aria-hidden="true"
          style={{ left: "30%", top: 0, background: `radial-gradient(closest-side,${p.palette[0]} 0 40%,transparent)` }}
        />
        <a className="pj-back" href="#work">
          ← all work
        </a>
        <div className="pj-kicker">
          <span className="label-chip lc-plum">
            {p.category}
          </span>
          <span className="label-chip lc-sage">{p.year}</span>
        </div>
        <h1 className="pj-title split">
          <SplitText text={p.title} /> <em>{p.em}</em>
        </h1>
        <p className="pj-intro reveal">{p.intro}</p>
        <dl className="pj-meta reveal">
          {[
            ["type", p.type],
            ["year", p.year],
            ["role", p.role],
            ["tools", p.tools],
          ].filter(([, v]) => v).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="pj-cover">
        {art("hero image", "c1", "c1 reveal-img")}
        {art("detail shot", "c2", "c2 reveal-img")}
        {art("close-up", "c3", "c3 reveal-img")}
        <Burst className="spin" seed={p.slug} points={14} inner={0.55} fill={p.stickerColor} />
      </div>

      <section className="chapter">
        <div className="ch-label">
          <h2>the brief</h2>
          <span className="serif">where it started</span>
        </div>
        <div className="ch-body reveal">
          <p>
            Write two or three sentences about the brief: who it was for, what
            the problem or prompt was, and any constraints like time, budget or
            format.
          </p>
          <span className="hand">↳ add the one line that made this project exciting</span>
          <ul className="steps">
            {steps.map(([b, s]) => (
              <li key={b}>
                <b>{b}</b>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="chapter">
        <div className="ch-label">
          <h2>research</h2>
          <span className="serif">looking closely</span>
        </div>
        <div className="ch-body reveal">
          <p>
            Share what was observed: market visits, trend research, archives,
            interviews, photos from the street. Keep it visual and let the
            moodboard do most of the talking.
          </p>
          <div className="mood">{mood.map(([c, l]) => art(l, c, c))}</div>
        </div>
      </section>

      <section className="chapter">
        <div className="ch-label">
          <h2>concept</h2>
          <span className="serif">the big idea</span>
        </div>
        <div className="ch-body reveal">
          <p>
            Describe the concept in a few lines: the story, the mood and why it
            fits the brief. Add the palette and type choices that carried it.
          </p>
          <div className="swatches">
            {p.palette.map((c) => (
              <div key={c} className="sw" style={{ background: c, color: c === "#4B263C" ? "#F3F0ED" : "#4B263C" }}>
                {c}
              </div>
            ))}
          </div>
          <span className="hand">palette pulled straight from the moodboard ✶</span>
        </div>
      </section>

      <section className="chapter">
        <div className="ch-label">
          <h2>process</h2>
          <span className="serif">sketches &amp; mess</span>
        </div>
        <div className="ch-body reveal">
          <p>
            Show the making: thumbnails, drafts, mock-ups, failed versions and
            what changed after feedback. Swipe through the strip below.
          </p>
          <div className="strip" tabIndex={0} aria-label="Process images">
            {processShots.map((l, k) =>
              art(l, `s${k}`, "", { "--r": `${k % 2 ? 1.5 : -1.5}deg` } as React.CSSProperties)
            )}
          </div>
        </div>
      </section>

      <section className="outcome">
        <h2>
          final <span className="serif">outcome</span>
        </h2>
        <div className="out-grid">{outcome.map(([c, l]) => art(l, c, `${c} reveal-img`))}</div>
        <p className="reveal">
          Close with the result and a reflection: what worked, what you learned,
          and what you would push further next time.
        </p>
      </section>

      <a className="next" href={`#work-${next.slug}`} data-cursor="next">
        <span>next project →</span>
        <b>
          {next.title} {next.em}
        </b>
      </a>
    </article>
  );
};

export default ProjectPage;
