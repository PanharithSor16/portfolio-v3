import type { Project } from "../data/Projects";
import Frame from "./Frame";
import TechList from "./TechList";

function ProjectFrame({ project, id }: { project: Project; id?: string }) {
  const titleId = `project-${project.id}`;
  const details = (
    <div>
      <p className="max-w-[48ch]">{project.description}</p>
      <TechList items={project.tools} className="mt-3" />
      {(project.link || project.github) && (
        <p className="mt-3 flex gap-6">
          {project.link && <a className="link" href={project.link}>Visit site</a>}
          {project.github && <a className="link" href={project.github}>View code</a>}
        </p>
      )}
    </div>
  );

  if (project.image === undefined) {
    return (
      <Frame id={id} labelledBy={titleId} className={`frame-lettered tone-${project.tone}`}>
        <h2 id={titleId} className="lettered-title">{project.title}</h2>
        {details}
      </Frame>
    );
  }

  return (
    <Frame id={id} labelledBy={titleId} className="frame-project">
      <img className="project-image" src={project.image} alt={project.imageAlt} />
      <div className="project-text">
        <h2 id={titleId} className="text-title">{project.title}</h2>
        {details}
      </div>
    </Frame>
  );
}

export default ProjectFrame;
