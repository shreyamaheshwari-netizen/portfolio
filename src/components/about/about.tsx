import Burst from "../decor/Burst";
import Placeholder from "../placeholder/Placeholder";
import { profile } from "../../data/profile";
import "./about.scss";

const About = () => (
  <section className="about" id="about">
    <div className="about-title">
      <h2 className="display about-big reveal">
        <span>hel</span>
        <span className="ht-o">l</span>
        <span>o!</span>
      </h2>
      <span className="serif about-script">the girl behind the sketchbook</span>
    </div>
    <div className="about-grid">
      <div className="about-photo">
        <Burst className="burst-about spin-slow" seed="about" />
        <div className="photo-frame reveal-img" data-speed="-0.05">
          <Placeholder kind="portrait" label="photo" seed="about" src={profile.photos.about.src} alt={profile.photos.about.alt} />
        </div>
        <div className="tape t2" />
        <div className="tape t3" />
        <span className="hand photo-note">me, probably thinking about fonts</span>
      </div>
      <div className="about-copy">
        <p className="lead reveal">
          I’m <b>{profile.name}</b>, a <b>{profile.degree}</b> student in{" "}
          <b>{profile.department}</b>, semester four, at <b>{profile.college}</b>.
        </p>
        <p className="reveal">{profile.about}</p>
        <div className="reveal">
          <div className="pass">
            <div className="tape pass-tape" />
            <div className="pass-main">
              <span className="label-chip">studying</span>
              <b>
                {profile.degree}, <span>{profile.department}</span>
              </b>
              <i className="serif">{profile.college}</i>
            </div>
            <div className="pass-stub">
              <span>Semester 4</span>
              <span>Batch of {profile.batch}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
