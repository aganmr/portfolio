import checkOutline from "../assets/check-circle-outline.svg";
import calendar from "../assets/calendar-month.svg";
import {
  companies,
  kyocera,
  spingine,
  spingineProjects,
  personalProjects,
  type JobBlock,
} from "../data/content";
import Collapsible from "./Collapsible";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

function JobSectionList({ block }: { block: JobBlock }) {
  return (
    <>
      {block.sections.map((section) => (
        <Collapsible
          key={section.title}
          title={section.title}
          subtitle={section.subtitle}
        >
          {section.items.map((item) => (
            <div className="checkrow" key={item}>
              <img src={checkOutline} alt="" />
              <span>{item}</span>
            </div>
          ))}
        </Collapsible>
      ))}
    </>
  );
}

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked">
      <div className="timeline">
        {companies.map((company, i) => (
          <div className="timeline-item" key={company.name}>
            {i > 0 && <div className="tline" aria-hidden="true" />}
            <div className="tcard">
              <b>{company.name}</b>
              <p className="sub">{company.sub}</p>
              <p className="job">{company.role}</p>
              <div className="tdate">
                <img src={calendar} alt="" />
                {company.period}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="jobblock">
        <h3>
          {kyocera.title} <span>{kyocera.company}</span>
        </h3>
        <p className="jsub">{kyocera.subtitle}</p>
        <JobSectionList block={kyocera} />
      </div>

      <div className="jobblock">
        <h3>
          {spingine.title} <span>{spingine.company}</span>
        </h3>
        <p className="jsub">{spingine.subtitle}</p>
        <JobSectionList block={spingine} />
        <div className="projgrid">
          {spingineProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>

      <div className="jobblock">
        <h3>Personal Projects</h3>
        <p className="jsub">Public projects released on my own time</p>
        <div className="projgrid two">
          {personalProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
