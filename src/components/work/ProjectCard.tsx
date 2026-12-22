import Placeholder from "../placeholder/Placeholder";
import { burstPath } from "../../utils/art";
import { imageSize } from "../../utils/imageSize";
import type { Project } from "../../data/profile";

interface Props {
  project: Project;
  index: number;
}

const ProjectCard = ({ project: p, index }: Props) => {
  const { width = 4, height = 3 } = p.cover ? imageSize(p.cover) : {};
  return (
  <a
    className={`card${height > width ? " tall" : ""}`}
    href={`#work-${p.slug}`}
    data-cursor="open"
    style={
      {
        "--r": `${p.tilt}deg`,
        "--ratio": `${width} / ${height}`,
        "--hov": p.hoverColor,
        "--st": p.stickerColor,
        transitionDelay: `${(index % 2) * 0.12}s`,
      } as React.CSSProperties
    }
  >
    {index % 2 ? (
      <span className="card-tape" aria-hidden="true" />
    ) : (
      <span className="card-sticker">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <path d={burstPath(12, 0.72, p.slug)} />
        </svg>
        {p.sticker}
      </span>
    )}
    <div className="card-media">
      <Placeholder label="project cover" seed={p.slug} palette={p.palette} src={p.cover} alt={`${p.title} ${p.em} cover`} />
    </div>
    <div className="card-meta">
      <h3 className="card-title">
        {p.title} <em>{p.em}</em>
      </h3>
      <span className="card-cat">
        {p.category} · {p.year}
      </span>
    </div>
  </a>
  );
};

export default ProjectCard;
