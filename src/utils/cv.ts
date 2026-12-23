// Builds a one-page CV as a PDF from the site's own content (data/profile.ts),
// so it always matches the site. jsPDF is loaded only when someone clicks
// "Download CV", keeping it out of the main bundle.

import { profile, projects, videography } from "../data/profile";

const PLUM: [number, number, number] = [75, 38, 60];
const LILAC: [number, number, number] = [169, 140, 203];
const INK: [number, number, number] = [60, 44, 54];
const SAGE: [number, number, number] = [214, 221, 181];
const TRACK: [number, number, number] = [232, 224, 238];

/** Tool badge colours: [square, mark] */
const BADGE = {
  ps: ["#001E36", "#31A8FF"],
  ai: ["#330000", "#FF9A00"],
  id: ["#49021F", "#FF3366"],
  pc: ["#1C1C1E", "#F3F0ED"],
  lr: ["#001E36", "#31A8FF"],
} as const;

export const cvFileName = `${profile.name.replace(/\s+/g, "_")}_CV.pdf`;

// The built-in PDF fonts only cover basic Latin, so swap the few fancy
// characters the content uses for plain ones.
const plain = (t: string) =>
  t
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, "-")
    .replace(/…/g, "...")
    .replace(/·/g, "|")
    .replace(/[^\x20-\x7E\n]/g, "");

export async function downloadCv(siteUrl: string) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const M = 18; // page margin
  const sideW = 58; // left column width
  const mainX = M + sideW + 10;
  const mainW = W - mainX - M;

  doc.setProperties({
    title: `${profile.name} - CV`,
    author: profile.name,
    subject: `${profile.headline}, ${profile.college}`,
  });

  // ── Header band ──────────────────────────────────────────
  doc.setFillColor(...PLUM);
  doc.rect(0, 0, W, 46, "F");
  doc.setFillColor(...LILAC);
  doc.circle(W - 22, 10, 16, "F");
  doc.setFillColor(...SAGE);
  doc.circle(W - 40, 40, 6, "F");

  doc.setTextColor(243, 240, 237);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  doc.text(plain(profile.name.toUpperCase()), M, 24);
  doc.setFont("times", "italic");
  doc.setFontSize(14);
  doc.text(plain(`${profile.headline}  |  ${profile.college}`), M, 34);

  // ── Helpers ──────────────────────────────────────────────
  const heading = (label: string, x: number, y: number, w: number) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...PLUM);
    doc.text(label.toUpperCase(), x, y, { charSpace: 0.6 });
    doc.setDrawColor(...LILAC);
    doc.setLineWidth(0.6);
    doc.line(x, y + 2, x + w, y + 2);
    return y + 8;
  };
  const para = (t: string, x: number, y: number, w: number, size = 9.5, lh = 4.6) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    doc.setTextColor(...INK);
    const lines = doc.splitTextToSize(plain(t), w) as string[];
    doc.text(lines, x, y);
    return y + lines.length * lh;
  };
  const list = (items: readonly string[], x: number, y: number, w: number) => {
    for (const it of items) {
      doc.setFillColor(...LILAC);
      doc.circle(x + 1, y - 1.2, 0.9, "F");
      y = para(it, x + 4, y, w - 4, 9.5, 4.6) + 0.6;
    }
    return y;
  };

  /** Badge, name and percentage, with a level bar underneath. Returns the next row's top. */
  const tool = (t: (typeof profile.tools)[number], x: number, top: number, w: number) => {
    const size = 7;
    const [square, mark] = BADGE[t.tone];
    doc.setFillColor(square);
    doc.roundedRect(x, top, size, size, 1.5, 1.5, "F");
    if (t.tone === "pc") {
      // a brush stroke: the built-in fonts have no pencil sign
      doc.setDrawColor(mark);
      doc.setLineCap("round");
      doc.setLineWidth(1);
      doc.line(x + 3.2, top + 3.8, x + 5.2, top + 1.8);
      doc.setFillColor(mark);
      doc.triangle(x + 1.6, top + 5.4, x + 2.2, top + 3.7, x + 3.3, top + 4.8, "F");
      doc.setLineCap("butt");
    } else {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(mark);
      doc.text(t.short, x + size / 2, top + 4.7, { align: "center" });
    }

    const tx = x + size + 2.6;
    const tw = w - size - 2.6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(t.name, tx, top + 3);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...PLUM);
    doc.text(`${t.level}%`, x + w, top + 3, { align: "right" });
    doc.setFillColor(...TRACK);
    doc.roundedRect(tx, top + 4.9, tw, 1.6, 0.8, 0.8, "F");
    doc.setFillColor(...LILAC);
    doc.roundedRect(tx, top + 4.9, (tw * t.level) / 100, 1.6, 0.8, 0.8, "F");
    return top + size + 2.4 + 3.4;
  };

  // ── Left column: contact, skills, tools, languages ───────
  let y = 60;
  y = heading("Contact", M, y, sideW);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...INK);
  const contact: [string, string][] = [
    [profile.email, `mailto:${profile.email}`],
    ...profile.socials.map((s) => [`${s.name}: ${s.label}`, s.url] as [string, string]),
    [siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""), siteUrl],
  ];
  for (const [label, url] of contact) {
    const lines = doc.splitTextToSize(plain(label), sideW) as string[];
    // every line is a link, so a wrapped address is clickable too
    lines.forEach((line, i) => doc.textWithLink(line, M, y + 4.2 * i, { url }));
    y += 4.2 * lines.length + 1.4;
  }
  y += 3;

  y = heading("Skills", M, y, sideW);
  y = list(profile.skills, M, y, sideW) + 3;

  y = heading("Tools", M, y, sideW);
  for (const t of profile.tools) y = tool(t, M, y - 3.4, sideW);
  y += 1.6;

  y = heading("Languages", M, y, sideW);
  list(profile.languages, M, y, sideW);

  // ── Main column: about, education, work ──────────────────
  y = 60;
  y = heading("About", mainX, y, mainW);
  y = para(profile.intro, mainX, y, mainW, 10, 5) + 5;

  y = heading("Education", mainX, y, mainW);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(...PLUM);
  doc.text(plain(`${profile.degree}, ${profile.department}`), mainX, y);
  y += 5;
  // the heading above already names the degree
  const semester = profile.status.replace(`${profile.degree}, `, "");
  y = para(`${profile.college}  |  ${semester}  |  Batch of ${profile.batch}`, mainX, y, mainW) + 6;

  const work = projects;
  y = heading("Selected work", mainX, y, mainW);
  for (const p of work) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...PLUM);
    doc.text(plain(`${p.title} ${p.em}`), mainX, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...LILAC);
    doc.text(plain(p.year), mainX + mainW, y, { align: "right" });
    y += 4.8;
    doc.setFont("times", "italic");
    doc.setFontSize(10);
    doc.setTextColor(...INK);
    const kind = doc.splitTextToSize(plain(p.type ? `${p.category} - ${p.type}` : p.category), mainW) as string[];
    doc.text(kind, mainX, y);
    y += 5 + (kind.length - 1) * 4.2;
    y = para(p.intro, mainX, y, mainW);
    y = para(`Role: ${p.role}`, mainX, y + 0.5, mainW, 9);
    y = para(`Tools: ${p.tools}`, mainX, y, mainW, 9);
    doc.textWithLink("View project online", mainX, y + 0.5, { url: `${siteUrl}#work-${p.slug}` });
    y += 9;
  }

  y = heading("Film & photography", mainX, y, mainW);
  y = para(`Videography: short films, ${videography.keyword}`, mainX, y, mainW) + 0.6;
  para("Photography: architecture, festivals and people at work", mainX, y, mainW);

  // ── Footer ───────────────────────────────────────────────
  const H = doc.internal.pageSize.getHeight();
  doc.setFont("times", "italic");
  doc.setFontSize(9);
  doc.setTextColor(...LILAC);
  doc.text("observed, imagined & designed", W / 2, H - 10, { align: "center" });

  doc.save(cvFileName);
}
