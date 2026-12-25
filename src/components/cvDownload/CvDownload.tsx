import cvPdf from "../../assets/shreya_maheshwari_cv.pdf";
import "./cvDownload.scss";

// "Download CV" button. To update the CV, replace the PDF in src/assets.
const download = () => {
  const link = document.createElement("a");
  link.href = cvPdf;
  link.download = "Shreya_Maheshwari_CV.pdf";
  link.click();
};

const CvDownload = ({ className = "", label = "download CV" }: { className?: string; label?: string }) => (
  <button type="button" className={`cv-btn ${className}`} onClick={download}>
    {label} <b aria-hidden="true">↓</b>
  </button>
);

export default CvDownload;
