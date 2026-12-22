// Single source of truth for the site's content. Edit this file to update
// text, links, skills, tools and projects; the components read from here.

import beyondCover from "../assets/beyond_cover.webp";
import backCover from "../assets/beyond_back_cover.webp";
import spreadTradition from "../assets/beyond_spread_tradition.webp";
import spreadCafe from "../assets/beyond_spread_cafe.webp";
import spreadLac from "../assets/beyond_spread_lac.webp";
import spreadUdaipur from "../assets/beyond_spread_udaipur.webp";
import pageUdaipur from "../assets/beyond_page_udaipur.webp";
import pageStreetwear from "../assets/beyond_page_streetwear.webp";
import typeHeadline from "../assets/beyond_type_headline.webp";
import typeCondensed from "../assets/beyond_type_condensed.webp";
import typeScript from "../assets/beyond_type_script.webp";
import typeBody from "../assets/beyond_type_body.webp";
import photoPortrait from "../assets/shreya_portrait.webp";
import photoHero from "../assets/shreya_hero.webp";
import photoAbout from "../assets/shreya_about.webp";
import photoJodhpur from "../assets/jodhpur_fort.webp";
import photoMoodboard from "../assets/shreya_moodboard.jpg";

// Images looked up by file name: case studies, photographs and film covers.
const images = import.meta.glob("../assets/{loewe,desigual,photo,video}_*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
function asset(name: string): string {
  const src = images[`../assets/${name}.webp`];
  if (!src) throw new Error(`Missing image: src/assets/${name}.webp`);
  return src;
}

const films = import.meta.glob("../assets/video_*.mp4", { eager: true, import: "default" }) as Record<string, string>;
function film(name: string): string {
  const src = films[`../assets/${name}.mp4`];
  if (!src) throw new Error(`Missing video: src/assets/${name}.mp4`);
  return src;
}

export type Palette = readonly string[];

export interface Project {
  slug: string;
  title: string;
  em: string; // second word, set in italic serif
  category: string;
  filter: FilterKey;
  year: string;
  /** Shown on the project page and in the CV; leave out to show nothing. */
  type?: string;
  tools: string;
  role: string;
  sticker: string;
  stickerColor: string;
  hoverColor: string;
  palette: Palette;
  tilt: number;
  intro: string;
  /** Optional real cover image (put files in src/assets/ and import them). */
  cover?: string;
  /** Invented stand-in work: shown on the site for layout, left out of the CV. */
  placeholder?: boolean;
  /** Who else worked on it, for group projects. */
  credit?: string;
  /** "beyond": bespoke magazine page. "case": data-driven page from `caseStudies`. */
  layout?: "beyond" | "case";
}

export type FilterKey = "editorial" | "branding" | "space" | "image" | "art";

export const filters: { key: FilterKey | "all"; label: string }[] = [
  { key: "all", label: "everything" },
  { key: "editorial", label: "editorial" },
  { key: "branding", label: "branding" },
  { key: "space", label: "visual merch" },
  { key: "image", label: "photo & campaign" },
  { key: "art", label: "digital art" },
];

export const profile = {
  name: "Shreya Maheshwari",
  firstName: "Shreya",
  lastName: "Maheshwari",
  headline: "Fashion Communication student",
  college: "NIFT Jodhpur",
  collegeUrl: "https://www.nift.ac.in/jodhpur/",
  degree: "Bachelor of Design",
  department: "Fashion Communication",
  status: "Bachelor of Design, Semester 4",
  batch: "2029",
  // Photos of Shreya (metadata stripped), plus the Mehrangarh photo in the Contact stamp.
  photos: {
    idCard: { src: photoPortrait, alt: "Shreya Maheshwari in a blue striped shirt, smiling" },
    hero: { src: photoHero, alt: "Shreya smiling in a floral sundress at a café" },
    about: { src: photoAbout, alt: "Shreya at her desk under fairy lights and a wall of collected posters" },
    jodhpur: { src: photoJodhpur, alt: "Carved sandstone windows of Mehrangarh Fort, Jodhpur" },
    moodboard: {
      src: photoMoodboard,
      alt: "Shreya's personal moodboard: sketches, pastels, food, festivals, concerts and old architecture",
    },
  },
  languages: ["Hindi", "English"],
  intro:
    "Somewhere between observing and imagining, I find my way into design. I’m Shreya, a Fashion Communication student interested in visual storytelling, creative exploration and everything in between.",
  about:
    "I like noticing small things — a shop window, a crumpled poster, the way a typeface feels — and turning them into stories people can see. My work moves between layout, image-making, branding and space, usually with a sketchbook somewhere nearby.",
  email: "shreya.maheshwari@nift.ac.in",
  socials: [
    {
      name: "Instagram",
      label: "@_lazyloop",
      url: "https://www.instagram.com/_lazyloop/",
    },
    {
      name: "Behance",
      label: "behance.net/shreyamaheshw18",
      url: "https://www.behance.net/shreyamaheshw18",
    },
    {
      name: "LinkedIn",
      label: "in/shreyamaheshwari13",
      url: "https://www.linkedin.com/in/shreyamaheshwari13",
    },
  ],
  disciplines: [
    "Visual merchandising",
    "Editorial & layout",
    "Typography",
    "Branding & identity",
    "Fashion campaigns & styling",
    "Photography",
    "Digital illustration & motion",
  ],
  marquee: [
    "visual merchandising",
    "editorial design",
    "typography",
    "branding",
    "fashion campaigns",
    "photography",
    "digital art",
  ],
  // level: how well she knows it, in percent (shown in the CV only)
  tools: [
    { short: "Ps", name: "Adobe Photoshop", tone: "ps", level: 80 },
    { short: "Ai", name: "Adobe Illustrator", tone: "ai", level: 75 },
    { short: "Id", name: "Adobe InDesign", tone: "id", level: 60 },
    { short: "✎", name: "Procreate", tone: "pc", level: 50 },
    { short: "Lr", name: "Adobe Lightroom", tone: "lr", level: 80 },
  ],
  skills: [
    "Visual storytelling",
    "Art direction",
    "Editorial design",
    "Concept development",
    "Moodboarding",
    "Brand identity",
    "Styling",
    "Illustration",
    "Photo editing",
    "Video editing",
    "Visual merchandising",
    "Animation",
  ],
} as const;

// All projects. Entries with `placeholder: true` are invented stand-ins and stay
// off the site: fill one in with real work and delete that line to show it.
const allProjects: Project[] = [
  {
    // Real project: LOEWE (case study content in `caseStudies.loewe` below)
    slug: "loewe",
    title: "LOEWE",
    em: "Windows",
    category: "Visual merchandising",
    filter: "space",
    year: "2026",
    type: "Academic project",
    tools: "Adobe Illustrator, hand-built prop",
    role: "Concept, window & installation design, planograms, prop making",
    sticker: "VM",
    stickerColor: "#D6DDB5",
    hoverColor: "#9FAD6E",
    palette: ["#263E31", "#5A6044", "#6B1D2A", "#B07A4B", "#D9CEB8"],
    tilt: -2,
    intro:
      "Two visual merchandising concepts for LOEWE: The Art of Unwrapping, a Holiday window, hero installation and in-store planograms, and a hand-built flower prop for Spring/Summer 2025.",
    cover: asset("loewe_cover_illustration"),
    layout: "case",
  },
  {
    // Real project: BEYOND magazine (custom page: components/projectPage/BeyondPage.tsx)
    slug: "beyond",
    title: "BEYOND",
    em: "Magazine",
    category: "Editorial design / Magazine publication",
    filter: "editorial",
    year: "2026",
    tools: "Adobe Photoshop, Adobe InDesign",
    role: "Concept, editorial design, layout, words & photography",
    sticker: "Id",
    stickerColor: "#E9B9C5",
    hoverColor: "#E9B9C5",
    palette: ["#7C5938", "#1F4D30", "#4F649D", "#712724", "#F3BE4F", "#C3D3E2", "#F1EBC9"],
    tilt: 2,
    intro:
      "An independent fashion and lifestyle magazine exploring culture, style and everyday stories, with the cover made in Adobe Photoshop and the pages designed in Adobe InDesign.",
    cover: beyondCover,
    layout: "beyond",
  },
  {
    // Real project: Desigual (case study content in `caseStudies.desigual` below)
    slug: "desigual",
    title: "Desigual",
    em: "Joy Shop",
    category: "Visual merchandising / Window display",
    filter: "space",
    year: "2026",
    type: "Group project · Space & Materiality",
    tools: "Hand-built props, reused materials",
    role: "Concept, props, window build",
    sticker: "VM",
    stickerColor: "#EFDFA0",
    hoverColor: "#EFDFA0",
    palette: ["#F2D23C", "#E4007C", "#1E9BD7", "#F08A24", "#2EA44F", "#111111"],
    tilt: 3,
    intro:
      "A toy-town \"Joy Shop\" window for Desigual's Joywear SS26 collection, built almost entirely from reused materials. Joy you can carry, with the handbag as the treasure.",
    credit: "Group project with Palak Phophaliya and Vasudha Sarraf",
    cover: asset("desigual_cover"),
    layout: "case",
  },
  {
    slug: "loud-letters",
    placeholder: true,
    title: "Loud",
    em: "Letters",
    category: "Typography",
    filter: "editorial",
    year: "2025",
    type: "Personal project",
    tools: "Illustrator, Procreate",
    role: "Lettering, poster design",
    sticker: "Aa",
    stickerColor: "#C6B1DF",
    hoverColor: "#D6DDB5",
    palette: ["#4B263C", "#C6B1DF", "#EFDFA0", "#F3F0ED"],
    tilt: -3,
    intro:
      "A poster series where each letterform is drawn from textures found on the street: painted walls, block prints and market signboards.",
  },
  {
    slug: "kesar-studio",
    placeholder: true,
    title: "Kesar",
    em: "Studio",
    category: "Branding & identity",
    filter: "branding",
    year: "2026",
    type: "Class project",
    tools: "Illustrator, InDesign, Photoshop",
    role: "Identity, packaging, guidelines",
    sticker: "brand",
    stickerColor: "#EFDFA0",
    hoverColor: "#EFDFA0",
    palette: ["#EFDFA0", "#4B263C", "#E9B9C5", "#9FAD6E"],
    tilt: 1.5,
    intro:
      "Identity for an imagined slow-fashion label rooted in Rajasthani craft: logo, colour, tags, packaging and a small guideline book.",
  },
  {
    slug: "golden-hour",
    placeholder: true,
    title: "Golden",
    em: "Hour",
    category: "Fashion campaign & photography",
    filter: "image",
    year: "2026",
    type: "Class project",
    tools: "Camera, Lightroom, Photoshop",
    role: "Styling, photography, retouching",
    sticker: "shoot",
    stickerColor: "#D6DDB5",
    hoverColor: "#E9B9C5",
    palette: ["#D9C9A7", "#E9B9C5", "#4B263C", "#C6B1DF"],
    tilt: -1.5,
    intro:
      "A sunset campaign shoot for a summer capsule, from moodboard and casting to styling, lighting and the final edit.",
  },
  {
    slug: "daydream-diaries",
    placeholder: true,
    title: "Daydream",
    em: "Diaries",
    category: "Digital art & motion",
    filter: "art",
    year: "2025",
    type: "Personal project",
    tools: "Procreate, Photoshop",
    role: "Illustration, animation",
    sticker: "art",
    stickerColor: "#E9B9C5",
    hoverColor: "#C6B1DF",
    palette: ["#C6B1DF", "#E9B9C5", "#D6DDB5", "#4B263C"],
    tilt: 3,
    intro:
      "Illustrated diary pages that slowly come to life, a series of small looping animations about ordinary days.",
  },
];

/** Projects on the site: the Work grid, project pages, "next project" links and the CV. */
export const projects = allProjects.filter((p) => !p.placeholder);

// ─── BEYOND case study (custom project page) ───
// Real pages are the beyond_*.webp files in src/assets.

export interface Shot {
  src: string;
  alt: string;
}

const beyond_contents = [
  { id: "by-tradition", kicker: "Cover story", title: "A Different Shade of Tradition", note: "A sequined saree reimagined as a contemporary outfit" },
  { id: "by-cafe", kicker: "Food", title: "A Little Pasta, A Lot of Flavour", note: "A café and food review" },
  { id: "by-lac", kicker: "Craft & culture", title: "A Circle of Colour, A Legacy of Craft", note: "Lac bangles and traditional craftsmanship" },
  { id: "by-udaipur", kicker: "Travel", title: "A View to Remember", note: "Udaipur through my lens" },
  { id: "by-pages", kicker: "Feature", title: "Ikigai", note: "A feature on finding purpose" },
  { id: "by-pages", kicker: "Trend", title: "Polka dots", note: "A polka dot fashion trend feature" },
];

const beyond_spreads = [
  {
    id: "by-tradition",
    src: spreadTradition,
    kicker: "Cover story",
    title: "A Different Shade of Tradition",
    text: "An old sequined saree becomes a bottle-green skirt, paired with a crisp white shirt and shot at Toorji Ka Jhalra, Jodhpur. A stacked headline breaks across the gutter while the photographs frame the story.",
  },
  {
    id: "by-cafe",
    src: spreadCafe,
    kicker: "Food review",
    title: "A Little Pasta, A Lot of Flavour",
    text: "A café review split into two moods: a blue page for the place, a cream page for the plates. Numbered sections on the left, three dishes zig-zagging down the right.",
  },
  {
    id: "by-lac",
    src: spreadLac,
    kicker: "Craft & culture",
    title: "A Circle of Colour, A Legacy of Craft",
    text: "Long-form writing on lac bangles, set in a classic serif with drop caps. Cut-out bangles orbit a central image, with a script pull quote closing the spread.",
  },
  {
    id: "by-udaipur",
    src: spreadUdaipur,
    kicker: "Travel",
    title: "A View to Remember",
    text: "Udaipur in diamond-cut frames: photographs rotated 45° tile across both pages, with the text column and headline tucked into the corners.",
  },
];

const beyond_pages: (Shot & { label: string })[] = [
  { src: pageUdaipur, alt: "BEYOND magazine page: Udaipur, this should be your next destination", label: "Udaipur opener" },
  { src: pageStreetwear, alt: "BEYOND magazine page: Loud & Unfiltered streetwear feature", label: "Loud & Unfiltered" },
];

const beyond_palette = [
  ["#7C5938", "sandstone", "cover"],
  ["#1F4D30", "bottle green", "cover story"],
  ["#F1EBC9", "paper cream", "throughout"],
  ["#4F649D", "café blue", "food review"],
  ["#712724", "lac maroon", "craft feature"],
  ["#F3BE4F", "marigold", "craft feature"],
  ["#C3D3E2", "powder blue", "travel"],
];

const beyond_typeRoles: (Shot & { role: string; note: string; cls: string })[] = [
  { src: typeHeadline, alt: "Headline typography from the cover story spread", role: "Headlines", note: "Heavy, wide sans set huge and stacked, allowed to run across images.", cls: "t-head" },
  { src: typeCondensed, alt: "Condensed headline with a script deck from the food spread", role: "Condensed heads & decks", note: "Tight condensed caps for punchy titles, softened with a script deck.", cls: "t-cond" },
  { src: typeBody, alt: "Serif body text with a drop cap from the craft feature", role: "Body copy", note: "A bookish serif with drop caps for long reads.", cls: "t-body" },
  { src: typeScript, alt: "Script pull quote from the craft feature", role: "Pull quotes", note: "Flowing script for quotes that should feel spoken.", cls: "t-script" },
];

const beyond_hierarchy = [
  { n: 1, label: "Headline", x: 53, y: 8 },
  { n: 2, label: "Deck / standfirst", x: 53, y: 56 },
  { n: 3, label: "Body columns", x: 27, y: 12 },
  { n: 4, label: "Pull quote", x: 27, y: 55 },
  { n: 5, label: "Image frames", x: 8, y: 30 },
  { n: 6, label: "Closing column", x: 88, y: 8 },
];

const beyond_process = [
  ["Concept", "Deciding what BEYOND stands for: culture, style and everyday stories."],
  ["Content", "Shooting, writing and gathering the stories for each section."],
  ["Visual direction", "Moodboards, a palette per story and the type pairings."],
  ["Grids in InDesign", "Page size, margins, columns and master pages."],
  ["Layout", "Spread by spread: placing images, text and overlaps."],
  ["Refine & export", "Proofing, consistency checks and the final PDF."],
];

export const beyond = {
  cover: beyondCover,
  backCover,
  spreadTradition,
  contents: beyond_contents,
  spreads: beyond_spreads,
  pages: beyond_pages,
  palette: beyond_palette,
  typeRoles: beyond_typeRoles,
  hierarchy: beyond_hierarchy,
  process: beyond_process,
};

// ─── Case studies (data-driven project pages) ───
// Rendered by components/projectPage/CaseStudyPage.tsx. Each page is a list
// of blocks. Image `tags` show as labels on the image. Images tagged with a
// tool name (e.g. "Adobe Illustrator") AND marked `showcase: true` also appear
// in that tool's gallery in Skills & Tools. Label anything AI-generated "AI-assisted".

export type ImageTag = "Adobe Illustrator" | "Adobe InDesign" | "AI-assisted" | "Hand-made" | "Photo";

export interface CaseImage {
  src: string;
  alt: string;
  caption?: string;
  tags?: ImageTag[];
  /** Also show this image in its tool's gallery in Skills & Tools (keep it to the best 2–3). */
  showcase?: boolean;
}

export type CaseBlock =
  | { kind: "chapter"; n: string; title: string; em: string; text: string }
  | { kind: "text"; title: string; em?: string; paras?: string[]; bullets?: string[]; chips?: string[] }
  | { kind: "gallery"; title?: string; em?: string; note?: string; layout: "feature" | "duo" | "trio" | "grid" | "strip"; images: CaseImage[] }
  | { kind: "keys"; title: string; em?: string; items: [string, string][] }
  | { kind: "specs"; title: string; em?: string; groups: { label: string; rows: [string, string][] }[] }
  | { kind: "palette"; title: string; em?: string; swatches: [hex: string, name: string, note?: string][] };

export interface CaseStudy {
  kicker: string[];
  summary: string;
  meta: [string, string][];
  hero: CaseImage;
  blocks: CaseBlock[];
}

const ill: ImageTag[] = ["Adobe Illustrator"];
const ai: ImageTag[] = ["AI-assisted"];

export interface Photo {
  src: string;
  alt: string;
  caption?: string;
  medium?: string;
}

const inLightroom = "edited in Lightroom";
const dancers: Photo = { src: asset("photo_dancers"), alt: "Garba night: dancers in red skirts twirling under warm stage lights, seen through haze", caption: "Garba night", medium: inLightroom };
const festivalSmoke: Photo = { src: asset("photo_festival_smoke"), alt: "A crowd in silhouette below golden smoke and beams of light at night", caption: "Smoke and light", medium: inLightroom };
const lakePavilion: Photo = { src: asset("photo_lake_pavilion"), alt: "White domed pavilion standing in green water under a cloudy sky", caption: "Pavilion on the water", medium: inLightroom };
const forestPath: Photo = { src: asset("photo_forest_path"), alt: "Sunlight falling through tall trees onto a forest path", caption: "Forest path" };

/** Photos in the Adobe Lightroom gallery in Skills & Tools. */
const lightroomPhotos = [dancers, forestPath, lakePavilion, festivalSmoke];

/** Films she shot and edited (components/videography). Files: src/assets/video_*.mp4, each with a .webp cover. */
export const videography = {
  chip: "video editing & videography",
  title: "moving",
  em: "pictures",
  intro: "Little films from trips and days out. I shoot them and cut them myself.",
  keyword: "shot & edited",
  tall: [
    { title: "Spectrum '26, on the ramp", src: film("video_spectrum_fashion_show"), poster: asset("video_spectrum_fashion_show") },
    { title: "Lake city", src: film("video_udaipur_lakes"), poster: asset("video_udaipur_lakes") },
  ],
  wide: [
    { title: "Golden hour safari", src: film("video_safari_sunset"), poster: asset("video_safari_sunset") },
    { title: "Fair day", src: film("video_fairground"), poster: asset("video_fairground") },
    { title: "Seeing life cinematically", src: film("video_seeing_cinematically"), poster: asset("video_seeing_cinematically") },
  ],
};
export type Film = (typeof videography.tall)[number];

/**
 * Photography & hand-made section (components/handmade). Put images in
 * src/assets and list them in `items`; the section stays off the live site
 * until there is at least one. `mediums` shows as pills when it isn't empty.
 */
export const handmade: {
  chip: string;
  title: string;
  em: string;
  intro: string;
  mediums: string[];
  items: Photo[];
} = {
  chip: "photography",
  title: "through",
  em: "my lens",
  intro: "Old stone, festival nights and people at work: things that made me stop and look twice.",
  mediums: [],
  items: [
    { src: asset("photo_stepwell_above"), alt: "Looking up at the carved stone tiers of a stepwell", caption: "Looking up the stepwell" },
    { src: asset("photo_stepwell_corridor"), alt: "Rows of carved stone pillars framing one another down a stepwell", caption: "Pillars in a row" },
    dancers,
    { src: asset("photo_welder"), alt: "A welder in a mask crouching over blue sparks beside a brick wall", caption: "Sparks" },
    festivalSmoke,
    lakePavilion,
    { src: asset("photo_night_balconies"), alt: "A long facade of lit balconies rising against a black sky", caption: "Balconies after dark" },
    { src: asset("photo_hawa_mahal"), alt: "The windows of Hawa Mahal lit up at night", caption: "Hawa Mahal at night" },
  ],
};

export const caseStudies: Record<string, CaseStudy> = {
  loewe: {
    kicker: ["Visual merchandising", "Window & in-store", "Academic project"],
    summary:
      "LOEWE is a Spanish luxury house, founded in Madrid in 1846 as a workshop of leather artisans, where craftsmanship meets creativity. I designed two visual merchandising concepts for it: a Holiday story that runs from the window to the shop floor, and a sculptural prop for the Spring/Summer 2025 collection.",
    meta: [
      ["brand", "LOEWE"],
      ["work", "Window, hero installation, planograms, store layout, prop"],
      ["software", "Adobe Illustrator (2D views & planograms)"],
      ["type", "Academic project · solo"],
    ],
    hero: { src: asset("loewe_cover_illustration"), alt: "Digital illustration of the LOEWE Holiday window: an olive ribbon rising from an oversized gift box", tags: ill },
    blocks: [
      {
        kind: "chapter",
        n: "01",
        title: "The Art of",
        em: "Unwrapping",
        text: "Holiday · a season of giving, crafted differently",
      },
      {
        kind: "text",
        title: "concept",
        em: "& theme",
        paras: [
          "Inspired by the anticipation and emotion of festive gifting, the concept turns the familiar elements of ribbons, folds and wrapping into oversized sculptural installations.",
          "The ribbon is the central visual element. It connects the window display, the entrance, the hero installation and the in-store merchandise displays into one continuous visual story, with handbags and ready-to-wear as the objects of desire.",
        ],
        chips: ["Sculptural", "Surreal", "Tactile", "Experimental", "Festive", "Artistic"],
      },
      {
        kind: "gallery",
        title: "moodboard",
        em: "& palette",
        layout: "feature",
        images: [{ src: asset("loewe_holiday_moodboard"), alt: "LOEWE Holiday moodboard: ribbons, gift boxes, festive windows and a burgundy-to-tan colour palette", caption: "Moodboard: festive ribbons, gifting and rich winter tones" }],
      },
      {
        kind: "palette",
        title: "holiday",
        em: "palette",
        swatches: [
          ["#6B1D2A", "Burgundy"],
          ["#9B1F29", "Velvet red"],
          ["#263E31", "Bottle green"],
          ["#5A6044", "Moss olive"],
          ["#D9CEB8", "Limestone"],
          ["#B07A4B", "Tan leather"],
        ],
      },
      {
        kind: "gallery",
        title: "the window",
        em: "unwrapped",
        note: "An oversized olive ribbon escapes an open gift box and twists upwards into a sculptural Christmas-tree form. The tan handbag is the reveal: the excitement of discovering a beautifully crafted gift.",
        layout: "duo",
        images: [
          { src: asset("loewe_cover_illustration"), alt: "Flat front-view illustration of the LOEWE Holiday window", caption: "Digital illustration, front view", tags: ill, showcase: true },
          { src: asset("loewe_holiday_window_render"), alt: "Realistic visualisation of the LOEWE Holiday window with ribbon sculpture, mannequins and handbags", caption: "Concept visualisation", tags: ai },
        ],
      },
      {
        kind: "keys",
        title: "window",
        em: "key elements",
        items: [
          ["WD-01", "Ribbon sculpture"],
          ["WD-02", "Oversized gift box"],
          ["WD-03", "Decorative gift-box lid"],
          ["WD-04", "Mannequins in contrasting winter looks"],
          ["WD-05", "Handbag pedestals"],
          ["WD-06", "Suspended festive elements"],
        ],
      },
      {
        kind: "gallery",
        title: "window",
        em: "front, top & side",
        note: "Overall dimensions and proportions, drawn as 2D views in Adobe Illustrator.",
        layout: "trio",
        images: [
          { src: asset("loewe_window_front"), alt: "LOEWE window front view with dimensions", caption: "Front view", tags: ill },
          { src: asset("loewe_window_top"), alt: "LOEWE window top view with dimensions", caption: "Top view", tags: ill },
          { src: asset("loewe_window_side"), alt: "LOEWE window side view with dimensions", caption: "Side view", tags: ill },
        ],
      },
      {
        kind: "gallery",
        title: "hero installation",
        em: "the unwrapped orbit",
        note: "Inside the store, the olive ribbon becomes a flowing spiral that frames two mannequins without hiding the garments. Suspended cylinders echo the window, and handbags sit on sculptural multi-level platforms.",
        layout: "duo",
        images: [
          { src: asset("loewe_hero_illustration"), alt: "Digital illustration of the LOEWE hero installation: a spiral olive ribbon around two mannequins", caption: "Digital illustration", tags: ill },
          { src: asset("loewe_hero_render"), alt: "Realistic visualisation of the spiral ribbon hero installation inside a LOEWE store", caption: "Concept visualisation", tags: ai },
        ],
      },
      {
        kind: "keys",
        title: "installation",
        em: "key elements",
        items: [
          ["HI-01", "Sculptural spiral ribbon"],
          ["HI-02", "Suspended cylindrical forms"],
          ["HI-03", "Mannequin display, outfit 01"],
          ["HI-04", "Mannequin display, outfit 02"],
          ["HI-05", "Multi-level handbag display"],
          ["HI-06", "Decorative gift boxes"],
          ["HI-07", "Circular display platform"],
          ["HI-08", "Concealed lighting system"],
        ],
      },
      {
        kind: "gallery",
        title: "installation",
        em: "front, side & top",
        layout: "trio",
        images: [
          { src: asset("loewe_hero_front"), alt: "Hero installation front elevation with dimensions", caption: "Hero installation, front view", tags: ill, showcase: true },
          { src: asset("loewe_hero_side"), alt: "Hero installation side view with dimensions", caption: "Side view", tags: ill },
          { src: asset("loewe_hero_top"), alt: "Hero installation top view with dimensions", caption: "Top view", tags: ill },
        ],
      },
      {
        kind: "gallery",
        title: "planograms",
        em: "in-store walls",
        note: "Ready-to-wear wall: a burgundy hero look, coordinated winter pieces in olive, sage, ivory, tan and burgundy, knitwear and gift boxes up top. Handbag gallery wall: a statement bag in a central olive niche framed by the ribbon and bow, smaller bags grouped by size and colour, with SLGs, shoes and gift boxes.",
        layout: "duo",
        images: [
          { src: asset("loewe_planogram_rtw"), alt: "Planogram 01: LOEWE ready-to-wear wall, Holiday, with dimensions and holiday touches", caption: "Planogram 01 · Ready-to-wear wall" },
          { src: asset("loewe_planogram_bags"), alt: "Planogram 02: LOEWE handbag gallery wall with SLGs and shoes, with dimensions", caption: "Planogram 02 · Handbag gallery wall" },
        ],
      },
      {
        kind: "gallery",
        title: "store",
        em: "layout",
        note: "Clear zones for handbags, ready-to-wear, footwear, accessories, small leather goods and gifting around an open central path. The hero installation anchors the space and links the entrance to every zone.",
        layout: "feature",
        images: [{ src: asset("loewe_store_layout"), alt: "LOEWE Holiday store layout plan with product zones and the central hero installation", caption: "Store layout" }],
      },
      {
        kind: "chapter",
        n: "02",
        title: "A Flower",
        em: "Coming to Life",
        text: "Spring/Summer 2025 · a poetic return home to the Spanish landscape",
      },
      {
        kind: "text",
        title: "theme",
        em: "& inspiration",
        paras: [
          "LOEWE's SS25 campaign explores the body, gesture and nature in the Catalonian countryside. Inspired by its forest landscapes and organic atmosphere, I designed a visual merchandising prop around a closed flower bud opening up.",
          "The flower stands for new beginnings, growth and the arrival of a new collection. Its opening petals create movement and reveal the product held inside.",
        ],
        bullets: ["Organic shapes found in nature", "A closed bud transforming into an open flower", "Curved, layered forms inspired by natural growth", "Earthy colours and textures of the Spanish landscape"],
      },
      {
        kind: "gallery",
        title: "sketches",
        layout: "feature",
        images: [
          { src: asset("loewe_ss25_sketch_colour"), alt: "Coloured sketches of the flower-bud prop holding a handbag", caption: "Colour studies" },
        ],
      },
      {
        kind: "palette",
        title: "colour",
        em: "theme",
        swatches: [
          ["#263A2E", "Olive & moss", "forest depth"],
          ["#604940", "Earth & bark", "warmth, tactility"],
          ["#B08011", "Yellow", "lightness"],
          ["#8D7F49", "Sage green", "earthy, understated"],
        ],
      },
      {
        kind: "text",
        title: "materials",
        bullets: [
          "Corrugated cardboard and mount board",
          "Craft wire for structural support",
          "Tissue paper for surface layering",
          "Masking tape and adhesive",
          "Acrylic paints",
          "Kraft paper for finishing and surface detail",
        ],
      },
      {
        kind: "gallery",
        title: "process",
        em: "by hand",
        note: "Building the cardboard framework, then the petals and the bag platform, then layering, painting and finishing.",
        layout: "strip",
        images: [1, 2, 3, 4, 5, 6].map((n) => ({ src: asset(`loewe_ss25_process_${n}`), alt: `Making the LOEWE flower prop, process photo ${n}`, tags: ["Hand-made"] as ImageTag[] })),
      },
      {
        kind: "gallery",
        title: "final",
        em: "prop",
        note: "The opening petals symbolise growth and new beginnings, the layered structure echoes the collection's sculptural silhouettes, and the earthy palette and handmade textures tie it to the Spanish landscape.",
        layout: "trio",
        images: [1, 2, 3].map((n) => ({ src: asset(`loewe_ss25_final_${n}`), alt: `The finished LOEWE flower prop, view ${n}`, tags: ["Hand-made"] as ImageTag[] })),
      },
      {
        kind: "gallery",
        title: "in the window",
        em: "visualised",
        layout: "trio",
        images: [1, 2, 3].map((n) => ({ src: asset(`loewe_ss25_window_${n}`), alt: `Visualisation of the flower prop in a LOEWE window, ${n}`, caption: "Concept visualisation", tags: ai })),
      },
    ],
  },

  desigual: {
    kicker: ["Visual merchandising", "Window display", "Group project"],
    summary:
      "For Space & Materiality we turned a Desigual window into a playful toy-town \"Joy Shop\" for the Joywear SS26 collection. The central idea is joy as something you can carry, with the handbag as the treasure. The aim: make passers-by stop, smile and look closer.",
    meta: [
      ["brand", "Desigual · Joywear SS26"],
      ["course", "Space & Materiality"],
      ["team", "Shreya Maheshwari, Palak Phophaliya, Vasudha Sarraf"],
      ["window", '71" H × 58" W × 14.5" D'],
    ],
    hero: { src: asset("desigual_cover"), alt: "The finished Desigual Joy Shop window with mascot, cake, balloon and a handbag on a striped podium", tags: ["Hand-made"] },
    blocks: [
      {
        kind: "text",
        title: "the brief",
        em: "& the brand",
        paras: [
          "Desigual is a Spanish fashion brand founded in Barcelona in 1984, known for patchwork, bold prints and clashing colour, and for its sign-off \"La vida es chula\": life is awesome. Its windows are art-led and full of oversized props, humour and colour.",
          "Joywear SS26 is dopamine dressing at its fullest: joy as an attitude, individuality, and fun with a touch of irony. Our window shopper: urban women aged 20 to 35 picking a statement bag as their first Desigual piece.",
        ],
        chips: ["Joy as an attitude", "Individuality", "Fun with irony"],
      },
      {
        kind: "text",
        title: "design",
        em: "narrative",
        paras: [
          "A cheerful mascot welcomes you into a little world of joy. Every prop is a small happy moment: a treat, a balloon, a curious friend. All of it leads your eye to the handbag, the joy you take home. The message: happiness isn't just worn, it's carried.",
        ],
        chips: ["Wear Joy. Carry Joy."],
      },
      {
        kind: "gallery",
        title: "moodboard",
        layout: "feature",
        images: [{ src: asset("desigual_moodboard"), alt: "Desigual Joy Shop moodboard: toy-like props, cakes, striped awnings and bright colours", caption: "Moodboard" }],
      },
      {
        kind: "palette",
        title: "signature",
        em: "palette",
        swatches: [
          ["#F8DD00", "Joy yellow"],
          ["#25B0E8", "Sky blue"],
          ["#F52323", "Cherry red"],
          ["#002536", "Deep navy"],
          ["#FECD73", "Peach"],
        ],
      },
      {
        kind: "gallery",
        title: "exploration",
        note: "Pencil thumbnails asking what joy looks like, mascot character studies and a rough front view at window scale, some finished in Procreate.",
        layout: "trio",
        images: [
          { src: asset("desigual_explorations"), alt: "Sheet of four window thumbnail explorations for the Desigual Joywear window", caption: "Window explorations" },
          { src: asset("desigual_mascot_sheet"), alt: "Mascot character exploration sheet", caption: "Mascot explorations" },
          { src: asset("desigual_front_rough"), alt: "Rough front view of the final Desigual window with dimensions and notes", caption: "Front view, rough" },
        ],
      },
      {
        kind: "gallery",
        title: "finalised",
        em: "ideation",
        layout: "feature",
        images: [{ src: asset("desigual_orthographic"), alt: "Line drawing of the Desigual window in top, front and side views", caption: "Top, front and side views", tags: ai }],
      },
      {
        kind: "keys",
        title: "what's in",
        em: "the window",
        items: [
          ["01", "The Desigual logo on sunny yellow, Joywear's lead colour"],
          ["02", "A scalloped awning that turns the window into a toy-town shop"],
          ["03", "A cheeky mascot, the playful host whose raised hand leads your eye to the bag"],
          ["04", "Cake, balloon and a peeking house: treats, freedom, surprise and nostalgia"],
          ["05", "Arches, circles and ribbed panels for depth and texture"],
          ["06", "A striped, fairground-style podium that makes the spotlit handbag the reward"],
          ["07", "The tagline \"Wear Joy. Carry Joy.\""],
        ],
      },
      {
        kind: "gallery",
        title: "props",
        em: "in real",
        layout: "strip",
        images: [
          { src: asset("desigual_prop_mascot"), alt: "Mascot prop with purple hair and moustache", caption: "Mascot · 37.5\" tall", tags: ["Hand-made"] },
          { src: asset("desigual_prop_cake"), alt: "Cake-slice prop", caption: "Cake slice", tags: ["Hand-made"] },
          { src: asset("desigual_prop_podium"), alt: "Cake-slice podium prop on a dodecahedron and cube", caption: "Cake-slice podium", tags: ["Hand-made"] },
          { src: asset("desigual_prop_house"), alt: "Small house prop with peeking eyes", caption: "Cute house", tags: ["Hand-made"] },
          { src: asset("desigual_prop_cart"), alt: "Hanging cart prop", caption: "Cart", tags: ["Hand-made"] },
        ],
      },
      {
        kind: "gallery",
        title: "final",
        em: "window",
        layout: "duo",
        images: [
          { src: asset("desigual_cover"), alt: "The finished Desigual Joy Shop window", caption: "Final window display", tags: ["Hand-made"] },
          { src: asset("desigual_real_window"), alt: "The Joy Shop window visualised in a real Desigual storefront", caption: "Visualised in a real storefront", tags: ai },
        ],
      },
    ],
  },
};

/** Work made with a given tool, for the clickable tools in Skills & Tools. */
export interface ToolWork extends CaseImage {
  /** Project slug, to link back. Photographs have none. */
  project?: string;
}

export function workMadeWith(tool: string): ToolWork[] {
  const out: ToolWork[] = [];
  const seen = new Set<string>();
  for (const [slug, cs] of Object.entries(caseStudies)) {
    for (const b of cs.blocks) {
      if (b.kind !== "gallery") continue;
      for (const im of b.images) {
        if (im.showcase && im.tags?.includes(tool as ImageTag) && !seen.has(im.src)) {
          seen.add(im.src);
          out.push({ ...im, project: slug });
        }
      }
    }
  }
  if (tool === "Adobe Photoshop") {
    out.push({ src: beyondCover, alt: "BEYOND magazine cover", caption: "BEYOND · cover", project: "beyond" });
  }
  if (tool === "Adobe Lightroom") {
    out.push(...lightroomPhotos.map(({ src, alt, caption }) => ({ src, alt, caption })));
  }
  if (tool === "Adobe InDesign") {
    out.push(
      ...beyond_spreads.map((s) => ({ src: s.src, alt: `BEYOND spread: ${s.title}`, caption: `BEYOND · ${s.title}`, project: "beyond" })),
    );
  }
  return out;
}
