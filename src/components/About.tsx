import checkOutline from "../assets/check-circle-outline.svg";
import { profile } from "../data/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" label="About" title="About me">
      <div className="about">
        <div className="about-text">
          <p>
            My name is <b>{profile.name}</b>. I am constantly seeking new
            interests and opportunities for growth and am not one to shy away
            from challenges.
          </p>
          <p>
            Whether it's tackling complex problems at work, taking on new and
            exciting projects, or pursuing personal goals, I embrace each
            challenge with enthusiasm and determination.
          </p>
          {profile.overview.map((item) => (
            <div className="checkrow" key={item}>
              <img src={checkOutline} alt="" />
              <span>{item}</span>
            </div>
          ))}
          <div className="stat">
            <span className="num">{profile.years}</span>
            <span className="cap">
              Years of
              <br />
              Industry Experience
            </span>
          </div>
        </div>
        <div className="about-pic">
          <img src={profile.toon} alt="" />
        </div>
      </div>
    </Section>
  );
}
