import EducationSummary from "./EducationSummary.json"
import CourseCategories from "./courseCategories.json"
const educationSummary = EducationSummary as {
  degree: string;
  institution: string;
  track: string;
  completedCredits: number;
  totalCredits: number;
};
const courseCategories = CourseCategories as {
  title: string;
  courses: {
    name: string;
    note?: string;
    credits: number;
  }[];
}[];
export default function RelevantStudies() {
  return (
    <section>
      <header>
        <h2>Education & Relevant Coursework</h2>
        <p>
          {educationSummary.degree} — {educationSummary.institution}
        </p>
        <p>Competence Track: {educationSummary.track}</p>
        <p>
          Completed: {educationSummary.completedCredits} / {educationSummary.totalCredits} ECTS
        </p>
      </header>

      <div>
        {courseCategories.map((category) => (
          <div key={category.title}>
            <h3>{category.title}</h3>
            <ul>
              {category.courses.map((course) => (
                <li key={course.name}>
                  {course.name}
                  {course.note ? ` (${course.note})` : ""} — {course.credits} cr
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}