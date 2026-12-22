import Marquee from "../marquee/Marquee";
import { profile } from "../../data/profile";
import "./footer.scss";

const Footer = () => (
  <footer className="foot">
    <Marquee
      tone="lilac"
      reverse
      items={[profile.name.toLowerCase(), profile.department.toLowerCase(), profile.college]}
    />
    <div className="foot-row">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span className="hand">observed, imagined &amp; designed</span>
      <a href="#top">back to top ↑</a>
    </div>
  </footer>
);

export default Footer;
