import SkillCard from "./SkillCard";
import { mockSkills } from "../data/mockData";

export default function SkillGrid() {
  return (
    <div className="container-custom py-16">
      <div className="text-center mb-12">
        <h2 className="section-title">Explore Skills</h2>
        <p className="text-gray-600 text-lg">
          Choose from a wide range of skills and start your learning journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockSkills.map((skill) => (
          <SkillCard
            key={skill.id}
            icon={skill.icon}
            name={skill.name}
            description={skill.description}
            courses={skill.courses}
          />
        ))}
      </div>
    </div>
  );
}
