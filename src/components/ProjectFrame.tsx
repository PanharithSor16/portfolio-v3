import type { Project } from "../data/Projects";
import Frame from "./Frame";

function ProjectFrame({ project, id }: { project: Project; id?: string }) {
  const titleId = `project-${project.id}`;
  return (
    <Frame id={id} labelledBy={titleId} className="frame-project">
      <img className="project-image" src={project.image} alt={project.imageAlt} />
      <div className="project-text">
        <h2 id={titleId} className="text-title">{project.title}</h2>
        <div>
          <p className="max-w-[48ch]">{project.description}</p>
          <p className="mt-4 flex gap-6">
            {project.link && <a className="link" href={project.link}>Visit site</a>}
            {project.github && <a className="link" href={project.github}>View code</a>}
          </p>
        </div>
      </div>
    </Frame>
  );
}

export default ProjectFrame;
