import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import ProjectFrame from "./components/ProjectFrame";
import Reel from "./components/Reel";
import { projects } from "./data/Projects";

function App() {
  return (
    <Reel>
      <Hero />
      <About />
      <Experience />
      {projects.map((project, index) => (
        <ProjectFrame
          key={project.id}
          project={project}
          id={index === 0 ? "projects" : undefined}
        />
      ))}
      <Contact />
    </Reel>
  );
}

export default App;
