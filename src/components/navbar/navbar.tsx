import { useEffect, useState } from "react";
import CvDownload from "../cvDownload/CvDownload";
import ThemeToggle from "../themeToggle/ThemeToggle";
import "./navbar.scss";

const links = [
  { href: "#skills", label: "skills" },
  { href: "#work", label: "work" },
  { href: "#videography", label: "films" },
  { href: "#about", label: "about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // before the hero's ID card can slide up behind the buttons
      setScrolled(y > 8);
      if (y > 300 && y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${hidden ? " hide" : ""}`}>
      <a href="#top" className="logo" aria-label="Shreya Maheshwari, home">
        <span className="logo-mark">S</span>
        <span className="logo-txt">
          shreya<i>.m</i>
        </span>
      </a>
      <nav className="nav-links" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <CvDownload label="CV" />
        <ThemeToggle />
        <a href="#contact" className="nav-cta">
          say hi <b>✺</b>
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
