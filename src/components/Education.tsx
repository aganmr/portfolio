import calendar from "../assets/calendar-month.svg";
import { education } from "../data/content";
import Section from "./Section";

// Wired up but intentionally not rendered in App.tsx yet —
// the placement of this section is still a decision pending.
export default function Education() {
  return (
    <Section id="education" label="Education" title="Education">
      <div className="edu-list">
        {education.map((item) => (
          <div className="tcard" key={item.school}>
            <b>{item.school}</b>
            <p className="sub">{item.detail}</p>
            <div className="tdate">
              <img src={calendar} alt="" />
              {item.year}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
