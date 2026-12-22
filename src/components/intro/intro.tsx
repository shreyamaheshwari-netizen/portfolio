import Burst from "../decor/Burst";
import Placeholder from "../placeholder/Placeholder";
import { profile } from "../../data/profile";
import "./intro.scss";

const Intro = () => (
  <section className="intro" aria-label="Introduction">
    <div className="bg-repeat" aria-hidden="true" data-speed="-0.1">
      observe imagine observe imagine observe imagine
    </div>
    <div className="intro-head reveal">
      <h2 className="mix">
        <span className="block">some</span>
        <span className="serif">where</span>
      </h2>
      <p className="intro-sub serif">
        between observing <br />
        and imagining…
      </p>
    </div>
    <div className="intro-quote reveal">
      <p>
        Somewhere between observing and imagining, I find my way into design.
        I’m {profile.firstName}, a {profile.department} student interested in{" "}
        <mark>visual storytelling</mark>, <mark className="m2">creative exploration</mark>{" "}
        and everything in between.
      </p>
      <span className="hand note-1">↖ that's me, basically</span>
    </div>
    <div className="intro-collage">
      <div className="polaroid p1 reveal-img" data-speed="0.06">
        <Placeholder
          label="moodboard"
          className="ph-sq"
          src={profile.photos.moodboard.src}
          alt={profile.photos.moodboard.alt}
        />
        <span className="hand">my moodboard</span>
      </div>
      <div className="tape t1" />
      <Burst className="burst-small spin-slow" seed="intro" />
    </div>
    <ul className="dirs reveal">
      <li>
        <span>what I make</span>
      </li>
      {profile.disciplines.map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
  </section>
);

export default Intro;
