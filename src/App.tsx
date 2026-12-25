import Contact from "./components/Contact";
import Frame from "./components/Frame";
import Hero from "./components/Hero";
import ProjectFrame from "./components/ProjectFrame";
import Reel from "./components/Reel";
import { projects } from "./data/Projects";

function App() {
  return (
    <Reel>
      <Hero />
      {projects.map((project, index) => (
        <ProjectFrame
          key={project.id}
          project={project}
          id={index === 0 ? "projects" : undefined}
        />
      ))}
      {/* Placeholder. Delete this frame once the project list is filled in. */}
      <Frame labelledBy="blank-title" className="frame-blank">
        <h2 id="blank-title" className="text-title">Unexposed frame</h2>
        <p className="text-lead">The next project goes here.</p>
      </Frame>
      <Contact />
    </Reel>
  );
}

export default App;
