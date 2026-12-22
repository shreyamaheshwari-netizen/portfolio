import React, { Suspense, useEffect, useRef } from "react";
// Self-hosted fonts (Latin subset only), bundled by Vite
import "@fontsource/unbounded/latin-800.css";
import "@fontsource/unbounded/latin-900.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-400-italic.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/caveat/latin-600.css";
import "@fontsource/caveat/latin-700.css";
import "./App.scss";
import "./theme.scss";
import Defs from "./components/decor/Defs";
import Cursor from "./components/cursor/Cursor";
import Navbar from "./components/navbar/navbar";
import Hero from "./components/hero/hero";
import Marquee from "./components/marquee/Marquee";
import Intro from "./components/intro/intro";
import Footer from "./components/footer/footer";
import SectionSkeleton from "./components/skeleton/SectionSkeleton";
import { handmade, profile, projects } from "./data/profile";
import { useHashRoute } from "./hooks/useHashRoute";
import { useParallax } from "./hooks/useParallax";
import { useReveal } from "./hooks/useReveal";

// Lazy loading the sections below the fold to keep the first load small
const Skills = React.lazy(() => import("./components/skills/skills"));
const Work = React.lazy(() => import("./components/work/work"));
const Videography = React.lazy(() => import("./components/videography/videography"));
const Handmade = React.lazy(() => import("./components/handmade/handmade"));
const About = React.lazy(() => import("./components/about/about"));
const Contact = React.lazy(() => import("./components/contact/contact"));
// Project pages are only downloaded when one is opened
const ProjectPage = React.lazy(
  () => import("./components/projectPage/ProjectPage")
);
// Projects with their own bespoke case-study layout
const BeyondPage = React.lazy(() => import("./components/projectPage/BeyondPage"));
const CaseStudyPage = React.lazy(() => import("./components/projectPage/CaseStudyPage"));

// The photography & hand-made section stays off the live site until it has
// work in it (set VITE_SHOW_DRAFTS=1 to preview it)
const SHOW_HANDMADE = handmade.items.length > 0 || import.meta.env.VITE_SHOW_DRAFTS === "1";

const HOME_TITLE = `${profile.name} — Portfolio`;

function App() {
  useReveal();
  useParallax();

  const hash = useHashRoute();
  const project = hash.startsWith("work-")
    ? projects.find((p) => `work-${p.slug}` === hash)
    : undefined;
  const homeY = useRef(0);
  const wasProject = useRef(false);

  // Page titles, scroll position and section jumps when the route changes
  useEffect(() => {
    if (project) {
      if (!wasProject.current) homeY.current = window.scrollY;
      document.title = `${project.title} ${project.em} — ${profile.name}`;
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      document.title = HOME_TITLE;
      if (wasProject.current) {
        // Back on the home page: jump to the requested section (it may still
        // be loading), or to where the visitor left off
        let tries = 0;
        const go = () => {
          const target = hash ? document.getElementById(hash) : null;
          if (target) target.scrollIntoView();
          else if (hash && tries++ < 30) requestAnimationFrame(go);
          else window.scrollTo({ top: homeY.current, behavior: "instant" });
        };
        requestAnimationFrame(go);
      }
    }
    wasProject.current = !!project;
  }, [project, hash]);

  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Defs />
      <Cursor />
      <Navbar />
      <main id="main" className="view" key={project ? project.slug : "home"}>
        {project ? (
          <Suspense fallback={<SectionSkeleton />}>
            {project.layout === "beyond" ? (
              <BeyondPage project={project} />
            ) : project.layout === "case" ? (
              <CaseStudyPage project={project} />
            ) : (
              <ProjectPage project={project} />
            )}
          </Suspense>
        ) : (
          <>
            <Hero />
            <Marquee items={profile.marquee} />
            <Intro />

            <Suspense fallback={<SectionSkeleton />}>
              <Skills />
            </Suspense>

            <Suspense fallback={<SectionSkeleton />}>
              <Work />
            </Suspense>

            <Suspense fallback={<SectionSkeleton />}>
              <Videography />
            </Suspense>

            {SHOW_HANDMADE && (
              <Suspense fallback={<SectionSkeleton />}>
                <Handmade />
              </Suspense>
            )}

            <Suspense fallback={<SectionSkeleton />}>
              <About />
            </Suspense>

            <Suspense fallback={<SectionSkeleton />}>
              <Contact />
            </Suspense>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
