import { useState } from "react";
import ToolGallery from "./ToolGallery";
import { profile, workMadeWith } from "../../data/profile";
import "./skills.scss";

const tones = ["s-l", "s-s", "s-p", "s-b"];

const wiggle = (e: React.MouseEvent<HTMLElement>) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.currentTarget.animate(
    [
      { rotate: "0deg" },
      { rotate: "-8deg" },
      { rotate: "6deg" },
      { rotate: "0deg" },
    ],
    { duration: 450, easing: "ease-out" }
  );
};

const PieceCount = ({ n }: { n: number }) =>
  n > 0 ? <i className="tool-count">{`${n} ${n === 1 ? "piece" : "pieces"} →`}</i> : null;

const Skills = () => {
  const [tool, setTool] = useState<(typeof profile.tools)[number] | null>(null);

  return (
    <section className="folder-band" id="skills" aria-label="Skills and tools">
      <div className="folder-inner">
        <div className="folder-text reveal">
          <span className="label-chip lc-sage">skills &amp; tools</span>
          <h2 className="mix">
            <span className="block">tools</span>{" "}
            <span className="serif">&amp; tricks</span>
          </h2>
          <p>
            Most projects start on paper and end up somewhere between Adobe and
            Procreate. These are the ones I reach for.{" "}
            <span className="hand">Tap a tool to see what I made with it.</span>
          </p>
          <div className="skills">
            <h3 className="hand">and the skills behind them →</h3>
            <ul className="sticker-list">
              {profile.skills.map((s, i) => (
                <li
                  key={s}
                  className={tones[i % tones.length]}
                  onClick={wiggle}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="folder">
          <div className="folder-back" />
          <div className="tools">
            {profile.tools.map((t) => (
              <button
                key={t.name}
                type="button"
                className={`tool tl-${t.tone}`}
                data-cursor="open"
                onClick={(e) => {
                  wiggle(e);
                  setTool(t);
                }}
                aria-label={`See work made in ${t.name}`}
              >
                <b>{t.short}</b>
                <span>{t.name}</span>
                <PieceCount n={workMadeWith(t.name).length} />
              </button>
            ))}
          </div>
          <div className="folder-front">
            <span>FC / portfolio</span>
          </div>
        </div>
      </div>
      {tool && (
        <ToolGallery
          tool={tool.name}
          short={tool.short}
          onClose={() => setTool(null)}
        />
      )}
    </section>
  );
};

export default Skills;
