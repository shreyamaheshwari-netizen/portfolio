import { useRef, useState } from "react";
import Orbit from "../decor/Orbit";
import CvDownload from "../cvDownload/CvDownload";
import { profile } from "../../data/profile";
import { imageSize } from "../../utils/imageSize";
import "./contact.scss";

const Contact = () => {
  const [toast, setToast] = useState("");
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast("email copied ✶");
    } catch {
      setToast(profile.email);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <section className="contact" id="contact">
      <div className="splash splash-c" aria-hidden="true" />
      <h2 className="contact-title display reveal">
        <span>LET'S</span>
        <span className="serif">make something</span>
        <span>TOGETHER</span>
        <Orbit className="orbit-c" />
      </h2>
      <div className="contact-grid">
        <p className="contact-lede reveal">
          Have a project, a collab, an internship or just an idea? I’d love to
          hear about it.
        </p>
        <ul className="links reveal">
          <li>
            <span>email</span>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="copy" onClick={copy} aria-label="Copy email">
              copy
            </button>
          </li>
          {profile.socials.map((s) => (
            <li key={s.name}>
              <span>{s.name.toLowerCase()}</span>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}{"\u00a0"}↗
              </a>
            </li>
          ))}
          <li>
            <span>cv</span>
            <CvDownload className="cv-big" label="download my CV" />
          </li>
        </ul>
      </div>
      <div className="stamp stamp-post" aria-hidden="true">
        <img src={profile.photos.jodhpur.src} alt="" {...imageSize(profile.photos.jodhpur.src)} loading="lazy" decoding="async" />
        <span>
          SAY HI ✶
        </span>
      </div>
      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </section>
  );
};

export default Contact;
