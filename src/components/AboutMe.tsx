import { Link } from "react-router";
export default function AboutMe() {
  return (
    <div id="about-me" className="hero">
      <h2>About Me</h2>
      <p>Hello,I'm Siina. I am studying ICT engineering at the Turku University of Applied Sciences. 
        My competence pathway is Software Development and information systems.
        </p>
      <ul className="moreinfo-box">
        <li><Link to="/about">More about me</Link></li>
        <li><Link to="/education">More about my education</Link></li>
      </ul>
    </div>
  )
}