import { burstPath } from "../../utils/art";

interface Props {
  className?: string;
  seed?: string;
  points?: number;
  inner?: number;
  fill?: string;
}

/** Decorative starburst. */
const Burst = ({ className = "", seed = "b", points = 16, inner = 0.52, fill }: Props) => (
  <svg
    className={`burst ${className}`}
    viewBox="0 0 200 200"
    aria-hidden="true"
    style={fill ? { fill } : undefined}
  >
    <path d={burstPath(points, inner, seed)} />
  </svg>
);

export default Burst;
