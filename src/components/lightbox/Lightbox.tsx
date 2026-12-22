import { useEffect, useRef, useState } from "react";
import "./lightbox.scss";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

const MAX_ZOOM = 3;

/** One open image. It first fits the screen; tapping it shows it large, to scroll around. */
const Viewer = ({ image, onClose }: { image: LightboxImage; onClose: () => void }) => {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  // Width of the enlarged image, and the point (0 to 1) to keep in the middle
  const [zoom, setZoom] = useState<{ width: number; x: number; y: number } | null>(null);
  const [canZoom, setCanZoom] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  useEffect(() => {
    const el = box.current;
    if (!el || !zoom || !img.current) return;
    el.scrollLeft = img.current.offsetWidth * zoom.x - el.clientWidth / 2;
    el.scrollTop = img.current.offsetHeight * zoom.y - el.clientHeight / 2;
  }, [zoom]);

  const largeWidth = () => {
    const el = img.current;
    return el ? Math.min(el.naturalWidth, el.offsetWidth * MAX_ZOOM) : 0;
  };
  const toggle = (x = 0.5, y = 0.5) => setZoom(zoom ? null : { width: largeWidth(), x, y });

  return (
    <div ref={box} className={`lightbox${zoom ? " large" : ""}`} role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <figure>
        <img
          ref={img}
          className={canZoom ? "can-zoom" : undefined}
          src={image.src}
          alt={image.alt}
          style={zoom ? { width: zoom.width } : undefined}
          onLoad={(e) => setCanZoom(largeWidth() > e.currentTarget.offsetWidth * 1.15)}
          onClick={(e) => {
            if (!canZoom) return;
            e.stopPropagation();
            const r = e.currentTarget.getBoundingClientRect();
            toggle((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
          }}
        />
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
      {canZoom && (
        <button
          className="lightbox-zoom"
          onClick={(e) => {
            e.stopPropagation();
            toggle();
          }}
        >
          {zoom ? "fit to screen" : "zoom in"}
        </button>
      )}
      <button className="lightbox-close" onClick={onClose} aria-label="Close" autoFocus>
        ✕
      </button>
    </div>
  );
};

/** Full-screen image viewer. Esc, a click outside the image or the ✕ closes it. */
const Lightbox = ({ image, onClose }: { image: LightboxImage | null; onClose: () => void }) =>
  image && <Viewer key={image.src} image={image} onClose={onClose} />;

export default Lightbox;
