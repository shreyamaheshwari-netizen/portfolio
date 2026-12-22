import { useId } from "react";
import { PALETTE, burstPath, rng } from "../../utils/art";
import { imageSize } from "../../utils/imageSize";
import "./placeholder.scss";

type Kind = "art" | "portrait" | "cutout";

interface Props {
  kind?: Kind;
  label: string;
  seed?: string;
  palette?: readonly string[];
  className?: string;
  style?: React.CSSProperties;
  /** Real image: when set, it replaces the generated artwork (lazy-loaded). */
  src?: string;
  alt?: string;
}

/**
 * Stand-in artwork until real images arrive: an abstract collage in the
 * site palette with a small label. Pass `src` to show a real image instead;
 * it is lazy-loaded and decoded off the main thread.
 */
const Placeholder = ({
  kind = "art",
  label,
  seed = "",
  palette,
  className = "",
  style,
  src,
  alt,
}: Props) => {
  const id = useId().replace(/:/g, "");

  if (src) {
    return (
      <div className={`ph ph-img ${className}`} style={style}>
        <img src={src} alt={alt ?? label} {...imageSize(src)} loading="lazy" decoding="async" />
      </div>
    );
  }

  const r = rng(kind + seed + label);
  const p = palette ?? PALETTE;
  const pick = () => p[Math.floor(r() * p.length)];
  const bg = kind === "portrait" ? "#D9C9A7" : pick();
  let fg = pick();
  if (fg === bg) fg = "#4B263C";
  const dots = 0.4 + r() * 0.5;

  const shapes: React.ReactNode[] = [];
  if (kind === "art") {
    const n = 3 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const t = r();
      const x = r() * 400;
      const y = r() * 500;
      const s = 60 + r() * 170;
      const c = pick();
      const rot = r() * 90;
      if (t < 0.3) shapes.push(<circle key={i} cx={x} cy={y} r={s / 1.6} fill={c} />);
      else if (t < 0.6)
        shapes.push(
          <rect key={i} x={x - s / 2} y={y - s / 2} width={s} height={s * 1.3} fill={c} transform={`rotate(${rot} ${x} ${y})`} />
        );
      else if (t < 0.8)
        shapes.push(
          <path key={i} d={`M${x} ${y} q ${s} ${-s} ${s * 2} 0 t ${s * 2} 0`} stroke={c} strokeWidth={10 + r() * 16} fill="none" strokeLinecap="round" />
        );
      else
        shapes.push(
          <g key={i} transform={`translate(${x - 60} ${y - 60}) scale(.6)`}>
            <path d={burstPath(10, 0.6, x)} fill={c} />
          </g>
        );
    }
  } else {
    const cut = kind === "cutout";
    shapes.push(
      <circle key="h" cx="200" cy="170" r="70" fill={cut ? "#4B263C" : "#6B3A57"} opacity=".9" />,
      <path key="b" d="M70 520 C80 330 140 270 200 270 C260 270 320 330 330 520Z" fill={cut ? "#9FAD6E" : "#A98CCB"} />,
      ...[330, 370, 410].map((y, i) => (
        <path key={`s${i}`} d={`M${118 - i * 7} ${y} L${282 + i * 7} ${y}`} stroke="#F3F0ED" strokeWidth="10" opacity=".5" />
      ))
    );
  }

  return (
    <div className={`ph ${className}`} style={style}>
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="1.4" fill={fg} opacity=".35" />
          </pattern>
        </defs>
        <rect width="400" height="500" fill={bg} />
        <rect width="400" height="500" fill={`url(#${id})`} opacity={dots} />
        {shapes}
      </svg>
      <span className="ph-label">{label}</span>
    </div>
  );
};

export default Placeholder;
