import { useEffect, useRef, useState } from "react";
import { videography, type Film } from "../../data/profile";
import { imageSize } from "../../utils/imageSize";
import "./videography.scss";

interface CardProps {
  film: Film;
  /** Playing with sound, with the browser's own controls showing */
  active: boolean;
  onActive: (on: boolean) => void;
}

/** Plays silently while it's on screen; a tap turns on sound and controls. */
const FilmCard = ({ film, active, onActive }: CardProps) => {
  const video = useRef<HTMLVideoElement>(null);
  const stop = useRef(onActive);
  useEffect(() => {
    stop.current = onActive;
  }, [onActive]);

  // Set on the element: React leaves the `muted` attribute out of the HTML
  useEffect(() => {
    if (video.current) video.current.muted = !active;
  }, [active]);

  useEffect(() => {
    const v = video.current;
    if (!v || !("IntersectionObserver" in window)) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // Browsers may refuse (low power mode): the cover stays and a tap still works
          if (!still) v.play().catch(() => {});
        } else {
          v.pause();
          stop.current(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const start = () => {
    const v = video.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => {});
    onActive(true);
    v.focus();
  };

  return (
    <figure className="vg-card reveal">
      <div className="vg-screen">
        <video
          ref={video}
          src={film.src}
          poster={film.poster}
          {...imageSize(film.poster)}
          aria-label={film.title}
          controls={active}
          tabIndex={active ? 0 : -1}
          muted
          loop
          playsInline
          preload="none"
        />
        {!active && (
          <button className="vg-tap" onClick={start} aria-label={`Play with sound: ${film.title}`}>
            <span className="vg-sound" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" />
                <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              sound on
            </span>
          </button>
        )}
      </div>
      <figcaption>{film.title}</figcaption>
      <span className="label-chip vg-sticker">{videography.keyword}</span>
    </figure>
  );
};

/** Films she shot and edited. They come from `videography` in data/profile.ts. */
const Videography = () => {
  const { chip, title, em, intro, keyword, tall, wide } = videography;
  const [active, setActive] = useState<string | null>(null);

  const card = (f: Film) => (
    <FilmCard
      key={f.src}
      film={f}
      active={active === f.src}
      onActive={(on) => setActive((now) => (on ? f.src : now === f.src ? null : now))}
    />
  );

  return (
    <section className="videography" id="videography" aria-label="Video editing and videography">
      <div className="vg-head reveal">
        <span className="label-chip lc-plum">{chip}</span>
        <h2 className="mix">
          <span className="block">{title}</span> <span className="serif">{em}</span>
        </h2>
        <p>
          {intro} <span className="label-chip vg-key">{keyword}</span>
        </p>
      </div>
      <div className="vg-grid">
        {tall.map(card)}
        <div className="vg-wide">{wide.map(card)}</div>
      </div>
    </section>
  );
};

export default Videography;
