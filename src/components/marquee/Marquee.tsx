import { useState } from "react";
import "./marquee.scss";

interface Props {
  items: readonly string[];
  tone?: "plum" | "lilac";
  reverse?: boolean;
}

/** Endless ticker. Items are doubled so the loop is seamless.
    Hovering pauses it (CSS); touch screens have no hover, so there a tap toggles it. */
const Marquee = ({ items, tone = "plum", reverse = false }: Props) => {
  const [paused, setPaused] = useState(false);
  const onTap = () => {
    if (window.matchMedia("(hover: none)").matches) setPaused(!paused);
  };
  const row = [...items, ...items];
  return (
    <div className={`marquee marquee-${tone}${paused ? " paused" : ""}`} aria-hidden="true" onClick={onTap}>
      <div className={`marquee-track${reverse ? " rev" : ""}`}>
        {row.map((t, i) => (
          <span key={i} className="mq-item">
            <span>{t}</span>
            <i>{i % 2 ? "✦" : "✺"}</i>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
