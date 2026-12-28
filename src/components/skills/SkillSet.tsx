import Skill from "./Skill";
export default function SkillSet({ skills }: { skills: string[] }) {
  return (
    <div className="skills-list">
      {skills.map((skill) => (
        <Skill key={skill} name={skill} />
      ))}
    </div>
  );
}