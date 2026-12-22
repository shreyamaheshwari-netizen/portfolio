import { useCallback, useEffect, useState } from "react";
import Lightbox, { type LightboxImage } from "../lightbox/Lightbox";
import { projects, workMadeWith } from "../../data/profile";
import { imageSize } from "../../utils/imageSize";
import "./toolGallery.scss";

/*
  Panel that opens when a tool in Skills & Tools is clicked: everything made
  with that tool, gathered from image tags in data/profile.ts.
*/
const ToolGallery = ({ tool, short, onClose }: { tool: string; short: string; onClose: () => void }) => {
  const items = workMadeWith(tool);
  const [open, setOpen] = useState<LightboxImage | null>(null);
  const closeImage = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open) return; // the lightbox handles Esc while it's open
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const name = (slug: string) => {
    const p = projects.find((x) => x.slug === slug);
    return p ? `${p.title} ${p.em}` : slug;
  };

  return (
    <div className="tg" role="dialog" aria-modal="true" aria-label={`Work made in ${tool}`} onClick={onClose}>
      <div className="tg-panel" onClick={(e) => e.stopPropagation()}>
        <header className="tg-head">
          <span className="tg-tile">{short}</span>
          <h2>
            made in <span className="serif">{tool}</span>
          </h2>
          <button className="tg-close" onClick={onClose} aria-label="Close" autoFocus>
            ✕
          </button>
        </header>
        {items.length ? (
          <div className="tg-grid">
            {items.map((it) => (
              <figure key={it.src}>
                <button onClick={() => setOpen(it)} aria-label={`Enlarge: ${it.alt}`} data-cursor="zoom">
                  <img src={it.src} alt={it.alt} {...imageSize(it.src)} loading="lazy" decoding="async" />
                </button>
                <figcaption>
                  {it.caption && <span>{it.caption}</span>}
                  <a href={it.project ? `#work-${it.project}` : "#handmade"} onClick={onClose}>
                    {it.project ? name(it.project) : "photography"} →
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="tg-empty hand">work coming soon ✶</p>
        )}
      </div>
      <Lightbox image={open} onClose={closeImage} />
    </div>
  );
};

export default ToolGallery;
