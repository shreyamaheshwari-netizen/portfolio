/** Shared SVG filters (spray-paint edge for the colour splashes). */
const Defs = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <filter id="spray">
      <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves={3} seed={4} />
      <feDisplacementMap in="SourceGraphic" scale={60} />
    </filter>
  </svg>
);

export default Defs;
