/** Splits text into letters so they can rise in one after another. */
const SplitText = ({ text, delay = 0 }: { text: string; delay?: number }) => (
  <>
    {[...text].map((ch, i) =>
      ch === " " ? (
        " "
      ) : (
        <span
          key={i}
          className="ch"
          style={{ transitionDelay: `${delay + i * 0.035}s` }}
        >
          {ch}
        </span>
      )
    )}
  </>
);

export default SplitText;
