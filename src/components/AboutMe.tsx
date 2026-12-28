import More from "./More"
export default function AboutMe() {
  return (
    <div id="about-me" className="hero">
      <h2>About Me</h2>
      <p>Hello,I'm Siina. I am studying ICT engineering at the Turku University of Applied Sciences. 
        My competence pathway is Software Development and information systems.
        </p>
      <ul className="moreinfo-box">
        <li><More href="/about">More about me</More></li>
        <li><More href="/education">More about my education</More></li>
      </ul>
    </div>
  )
}