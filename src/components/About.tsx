import { profile } from "../data/profile";
import Frame from "./Frame";
import TechList from "./TechList";

function About() {
  const { about, education, skills } = profile;
  const [lead, ...rest] = about;
  return (
    <Frame id="about" labelledBy="about-title" className="frame-about">
      <div className="about-text">
        <h2 id="about-title" className="text-title">{lead}</h2>
        {rest.map((paragraph) => (
          <p key={paragraph} className="max-w-[48ch]">{paragraph}</p>
        ))}
        <p className="about-school">
          <strong>{education.degree}</strong>
          <br />
          {education.school}, {education.years}
        </p>
      </div>
      <dl className="skills">
        {skills.map(({ area, items }) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{typeof items === "string" ? items : <TechList items={items} />}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

export default About;
