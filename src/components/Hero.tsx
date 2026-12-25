import { profile } from "../data/profile";
import Frame from "./Frame";

function Hero() {
  return (
    <Frame id="top" labelledBy="name" className="frame-hero">
      <h1 id="name" className="name">
        <span>{profile.firstName}</span> <span className="text-red">{profile.lastName}</span>
      </h1>
      <div className="hero-foot">
        <p className="max-w-[34ch] text-lead">{profile.intro}</p>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6 gap-y-2">
          <a className="link" href="#about">About</a>
          <a className="link" href="#experience">Experience</a>
          <a className="link" href="#projects">Projects</a>
          <a className="link" href="#contact">Contact</a>
        </nav>
      </div>
    </Frame>
  );
}

export default Hero;
