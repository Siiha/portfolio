import More from "./More"
export default function AboutMe() {
  return (
    <div id="about-me" className="hero">
      <h2>About Me</h2>
      <p>Hello,I'm Siina. I am studying ICT engineering at the Turku university of applied sciences. 
        My competence pathway is Software Development and information systems.
        </p>
      <More href="/about">More about me</More>
    </div>
  )
}