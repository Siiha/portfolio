import More from "../components/More";
export default function About() {
  return (
    <>
    <h1>About Me</h1>
    <div>
    <h2>Education</h2>
    <p>I am studying ICT engineering at the Turku University of Applied Sciences. My competence pathway is Software Development and information systems.</p>
    <More href="/education">More about my education</More>
    </div>
    <div>
    <h2>
    Hobbies
    </h2>
    <p>When I'm not educating, I like to read books, compete in CodeChef programming contests, and play video games.</p>    
    </div>
    </>
  );
}