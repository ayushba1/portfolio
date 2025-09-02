import React from 'react';

const skills = [
  {
    category: "Frontend",
    tech: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS"]
  },
  {
    category: "Backend",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "REST API"]
  },
  {
    category: "Programming Languages",
    tech: ["C++", "Python"]
  },
  {
    category: "Tools & Platforms",
    tech: ["Git", "GitHub", "Postman", "VS Code", "Netlify", "Vercel"]
  },
  {
    category: "Other Skills",
    tech: ["Machine Learning", "DSA", "Problem Solving"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-black via-blue-900 to-black text-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
        <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-blue-700 transition-shadow">
              <h3 className="text-xl font-semibold mb-4">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.tech.map((techItem, i) => (
                  <span key={i} className="text-sm bg-blue-100 text-blue-900 px-2 py-1 rounded">
                    {techItem}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
