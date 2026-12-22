import { useState } from "react";
import Burst from "../decor/Burst";
import Lightbox from "../lightbox/Lightbox";
import Placeholder from "../placeholder/Placeholder";
import { handmade } from "../../data/profile";
import { imageSize } from "../../utils/imageSize";
import "./handmade.scss";

/** Photography & hand-made work. Items come from `handmade` in data/profile.ts. */
const Handmade = () => {
  const [open, setOpen] = useState<(typeof handmade.items)[number] | null>(null);
  const { chip, title, em, intro, mediums, items } = handmade;

  return (
    <section className="handmade" id="handmade" aria-label="Photography">
      <div className="hm-head reveal">
        <span className="label-chip lc-sage">{chip}</span>
        <h2 className="mix">
          <span className="block">{title}</span> <span className="serif">{em}</span>
        </h2>
        <p className="hm-intro">{intro}</p>
        {mediums.length > 0 && (
          <ul className="hm-mediums" aria-label="Mediums">
            {mediums.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
      </div>

      {items.length > 0 ? (
        <div className="hm-grid">
          {items.map((it, i) => {
            const { width = 4, height = 5 } = imageSize(it.src);
            return (
            <figure key={it.src} className="hm-item reveal-img" style={{ "--r": `${i % 2 ? 1 : -1}deg`, "--ratio": width / height } as React.CSSProperties}>
              <button className="hm-zoom" onClick={() => setOpen(it)} aria-label={`Enlarge: ${it.alt}`} data-cursor="zoom">
                <Placeholder label={it.alt} src={it.src} alt={it.alt} className="hm-img" />
              </button>
              {(it.caption || it.medium) && (
                <figcaption>
                  {it.caption}
                  {it.medium && <span className="hm-medium">{it.medium}</span>}
                </figcaption>
              )}
            </figure>
            );
          })}
        </div>
      ) : (
        <p className="hm-soon hand reveal">fresh pages from the sketchbook, coming soon ✎</p>
      )}

      <Burst className="hm-burst spin-slow" seed="handmade" />
      {open && <Lightbox image={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

export default Handmade;
