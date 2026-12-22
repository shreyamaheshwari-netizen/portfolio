import Burst from "../decor/Burst";
import Orbit from "../decor/Orbit";
import Placeholder from "../placeholder/Placeholder";
import { profile } from "../../data/profile";
import "./hero.scss";

const Hero = () => (
  <section className="hero" id="top">
    <div className="hero-bg-word" aria-hidden="true" data-speed="-0.15">
      design · story · design · story ·
    </div>
    <div className="splash splash-a" aria-hidden="true" data-speed="0.08" />
    <div className="splash splash-b" aria-hidden="true" data-speed="-0.05" />

    {/* Designer ID card sticker */}
    <figure className="idcard float-slow" data-speed="0.12">
      <div className="idcard-top">
        <span>DESIGNER IDENTIFICATION</span>
        <span>Nº {profile.batch}—FC</span>
      </div>
      <div className="idcard-body">
        <Placeholder kind="portrait" label="photo" seed="id" className="idcard-photo" src={profile.photos.idCard.src} alt={profile.photos.idCard.alt} />
        <dl>
          <dt>name</dt>
          <dd>{profile.name}</dd>
          <dt>dept.</dt>
          <dd>{profile.department}</dd>
          <dt>campus</dt>
          <dd>{profile.college}</dd>
          <dt>status</dt>
          <dd>{profile.status.replace("Semester 4", "Semester\u00a04")}</dd>
        </dl>
      </div>
      <div className="idcard-sign">{profile.firstName}</div>
      <div className="stamp stamp-round" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs>
            <path id="stamp-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
          </defs>
          <text>
            <textPath href="#stamp-circle">CURIOUS · CREATIVE · INNOVATIVE ·</textPath>
          </text>
          <circle cx="50" cy="50" r="22" />
        </svg>
        <b>✶</b>
      </div>
      <div className="barcode" aria-hidden="true" />
    </figure>

    <h1 className="hero-title">
      <span className="ht-line ht-1">
        <span className="w">SHR</span>
        <span className="ht-o">E</span>
        <span className="w">YA</span>
      </span>
      <span className="ht-line ht-2">{profile.lastName}</span>
      <Orbit />
    </h1>

    <div className="hero-cutout" data-speed="-0.08">
      <Burst className="burst-hero spin" seed="hero" />
      <Placeholder kind="cutout" label="photo" seed="cut" className="cutout" src={profile.photos.hero.src} alt={profile.photos.hero.alt} />
      <span className="tag tag-a">something's brewing</span>
      <span className="tag tag-b">come, I'll show you →</span>
    </div>

    <div className="hero-intro">
      <p className="hand">hi, hello —</p>
      <p>
        {profile.department} student at <b>{profile.college}</b>, making things
        where <em>observing</em> and <em>imagining</em> meet.
      </p>
      <a href="#work" className="btn">
        see the work <span>↘</span>
      </a>
    </div>

    <div className="sticker sticker-flower float" data-speed="0.2" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <path d="M50 8c8 0 12 14 12 22 8-6 22-12 28-4s-4 18-12 22c8 2 20 10 16 18s-18 6-26 0c2 8 0 22-10 24s-14-12-14-22c-8 6-22 10-26 2s8-18 16-22c-8-4-20-12-16-20s20-4 26 2c-2-10 0-22 6-22z" />
        <circle cx="50" cy="50" r="9" />
      </svg>
    </div>
    <div className="sticker sticker-star float-rev" data-speed="0.3" aria-hidden="true">
      ✦
    </div>
    <div className="sticker sticker-pill" data-speed="0.1">
      B.Des FC · batch of '{profile.batch.slice(2)}
    </div>
    <svg className="doodle-arrow" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M20,10 C80,10 100,50 60,70 C30,85 40,40 70,50 C100,60 90,100 70,110 M70,110 l-14,-4 M70,110 l4,-14" />
    </svg>
  </section>
);

export default Hero;
