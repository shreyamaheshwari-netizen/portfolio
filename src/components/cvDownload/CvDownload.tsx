import { useState } from "react";
import "./cvDownload.scss";

// "Download CV" button. The PDF is generated in the browser from
// data/profile.ts (see utils/cv.ts), so it always matches the site.
const CvDownload = ({ className = "", label = "download CV" }: { className?: string; label?: string }) => {
  const [busy, setBusy] = useState(false);

  const download = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const { downloadCv } = await import("../../utils/cv");
      const siteUrl = window.location.origin + import.meta.env.BASE_URL;
      await downloadCv(siteUrl);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button type="button" className={`cv-btn ${className}`} onClick={download} disabled={busy} aria-busy={busy}>
      {busy ? "making PDF…" : label} <b aria-hidden="true">↓</b>
    </button>
  );
};

export default CvDownload;
