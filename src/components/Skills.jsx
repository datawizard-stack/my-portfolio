import React from "react";

const skills = [
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Sequelize",
  "TypeScript",
  "HTML",
  "CSS",
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-blue-50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-900">My Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-200 text-blue-800 px-4 py-2 rounded-full font-semibold text-sm md:text-base shadow-md"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
