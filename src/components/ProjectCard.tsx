import checkOutline from "../assets/check-circle-outline.svg";
import type { Feature, Project } from "../data/content";

function FeatureText({ feature }: { feature: Feature }) {
  if (!feature.link) return <>{feature.text}</>;

  const parts = feature.text.split(feature.link.label);
  return (
    <>
      {parts[0]}
      <a href={feature.link.href} target="_blank" rel="noreferrer">
        {feature.link.label}
      </a>
      {parts[1]}
    </>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="proj">
      <img className="shot" src={project.image} alt={project.name} />
      <div className="badges">
        {project.badges.map((badge) =>
          badge.href === "#" ? (
            <span key={badge.label} className="badge-static">
              <img src={badge.icon} alt={badge.label} />
            </span>
          ) : (
            <a
              key={badge.label}
              href={badge.href}
              target="_blank"
              rel="noreferrer"
              aria-label={badge.label}
            >
              <img src={badge.icon} alt={badge.label} />
            </a>
          ),
        )}
      </div>
      <b>{project.name}</b>
      <p className="prole">{project.role}</p>
      {project.features.map((feature) => (
        <p className="feat" key={feature.text}>
          <img src={checkOutline} alt="" />
          <span>
            <FeatureText feature={feature} />
          </span>
        </p>
      ))}
    </article>
  );
}
