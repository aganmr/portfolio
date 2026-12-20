import { skillGroups, type SkillLevel } from "../data/content";
import githubIcon from "../assets/github.svg";
import Collapsible from "./Collapsible";
import MaskedIcon from "./MaskedIcon";
import Section from "./Section";

const levelWidth: Record<SkillLevel, string> = {
  Expert: "92%",
  Advanced: "75%",
  Working: "40%",
};

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="Technical skills">
      <div className="skgrid">
        {skillGroups.map((group) => (
          <Collapsible
            key={group.id}
            title={group.title}
            subtitle={group.subtitle}
            icon={group.icon}
            defaultOpen={group.id === "mobile"}
          >
            {group.skills.map((skill) => (
              <div className="skrow" key={skill.name}>
                {skill.icon === githubIcon ? (
                  /* Monochrome icon: masked so it can be painted per theme */
                  <MaskedIcon src={skill.icon} className="sic" />
                ) : (
                  <img className="sic" src={skill.icon} alt="" />
                )}
                <span className="sname">{skill.name}</span>
                <span className="bar">
                  <i style={{ width: levelWidth[skill.level] }} />
                </span>
                <span className="lvl">{skill.level}</span>
              </div>
            ))}
          </Collapsible>
        ))}
      </div>
    </Section>
  );
}
