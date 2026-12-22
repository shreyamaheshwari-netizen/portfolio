import { useEffect, useRef } from "react";
import "./cursor.scss";

/** A plum bubble that follows the mouse over project links ("open", "next"). */
const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cx = 0, cy = 0, tx = 0, ty = 0, on = false, raf = 0;
    const label = el.firstElementChild as HTMLElement;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = (e.target as Element).closest<HTMLElement>("[data-cursor]");
      on = !!t;
      if (t) label.textContent = t.dataset.cursor ?? "";
    };
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      el.style.transform = `translate(${cx}px,${cy}px) scale(${on ? 1 : 0})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span>view</span>
    </div>
  );
};

export default Cursor;
