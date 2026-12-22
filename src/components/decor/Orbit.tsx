/** Hand-drawn loop that circles a headline. */
const Orbit = ({ className = "" }: { className?: string }) => (
  <svg className={`orbit ${className}`} viewBox="0 0 600 200" aria-hidden="true">
    <path d="M40,120 C20,40 300,10 520,50 C640,72 560,170 330,178 C150,184 40,160 60,110 C80,70 200,52 300,50" />
  </svg>
);

export default Orbit;
