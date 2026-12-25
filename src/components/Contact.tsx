import { profile } from "../data/profile";
import Frame from "./Frame";

function Contact() {
  return (
    <Frame id="contact" labelledBy="contact-title" className="frame-contact">
      <h2 id="contact-title" className="contact-title">Say hello</h2>
      <div className="hero-foot">
        <p className="max-w-[34ch] text-lead">
          {profile.email
            ? "Email me about a project, or look through my code on GitHub."
            : "Find me on GitHub, where I keep my code."}
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          {profile.email && <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>}
          <a className="link" href={profile.github}>GitHub</a>
          <a className="link" href="#top">Back to start</a>
        </p>
      </div>
    </Frame>
  );
}

export default Contact;
