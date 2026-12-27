import More from '../More';
import Projects from './Projects';
export default function ThreeNewestProjects() {
    return (
    <div id="three-newest-projects">
        <h2>Projects</h2>
        <Projects projects={[]} />
        {More("/projects")}

    </div>);
}