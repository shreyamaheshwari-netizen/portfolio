import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { filters, projects } from "../../data/profile";
import "./work.scss";

// Only offer filters that have a project behind them
const shownFilters = filters.filter((f) => f.key === "all" || projects.some((p) => p.filter === f.key));

const Work = () => {
  const [filter, setFilter] = useState<string>("all");

  const shown = projects.filter((p) => filter === "all" || p.filter === filter);

  // Gentle 3D tilt on the card under the pointer (mouse only)
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const c = (e.target as Element).closest<HTMLElement>(".card-media");
      if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.015)`;
    };
    const out = (e: PointerEvent) => {
      const c = (e.target as Element).closest<HTMLElement>(".card-media");
      if (c && !c.contains(e.relatedTarget as Node)) c.style.transform = "";
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerout", out);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
    };
  }, []);

  return (
    <section className="work" id="work">
      <div className="work-head">
        <div className="label-stack reveal">
          <span className="label-chip">selected</span>
          <h2 className="display">WORK</h2>
          <span className="serif work-sub">a few things I've made, broken and remade</span>
        </div>
        <div className="filters reveal" role="group" aria-label="Filter projects">
          {shownFilters.map((f) => (
            <button
              key={f.key}
              className={`chip${filter === f.key ? " on" : ""}`}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className={`work-grid${shown.length < 3 ? " few" : ""}`}>
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
        ))}
      </div>
    </section>
  );
};

export default Work;
