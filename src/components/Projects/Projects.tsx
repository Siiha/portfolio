import Project from "./Project";
import More from "../More";
import projects from "./Projects.json";
export default function Projects({
  projects,
}: {
  projects: {
    title: string
    description: string
    repository: string
  }[]
}) {
  return (
    <div>
      <h2>Projects</h2>
      {projects.map((project, index) => (
        <Project
          key={index}
          title={project.title}
          description={project.description}
          repository={project.repository}
        />
      ))}
      <More href="https://github.com/siiha?tab=repositories">More Projects</More>
    </div>
  )
}