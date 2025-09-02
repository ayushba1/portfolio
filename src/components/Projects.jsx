import React from 'react';

const projects = [
  {
    title: "AI and IoT Smart Cradle for Baby",
    description: "Developed a smart cradle using AI and IoT that detects baby movement and automates soothing responses.",
    tech: ["IoT", "AI", "Embedded C", "Python"],
    github: "https://github.com/your-username/smart-cradle",
    live: "#"
  },
  {
    title: "Spotify Clone",
    description: "Built a responsive Spotify Clone with streaming, playlists, and modern UI using MERN stack and Tailwind CSS.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    github: "https://github.com/your-username/spotify-clone",
    live: "#"
  },
  {
    title: "Myntra Frontend Clone",
    description: "Created a responsive clone of the Myntra homepage using React, Bootstrap, and API integration.",
    tech: ["React", "Bootstrap", "React Router", "CSS", "API"],
    github: "https://github.com/your-username/myntra-clone",
    live: "#"
  },
  {
    title: "College Fest Management System",
    description: "A full-stack web application to manage college fest events, registrations, and payments with secure login.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "Tailwind CSS"],
    github: "https://github.com/your-username/college-fest-management",
    live: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-black via-blue-900 to-black text-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-blue-700 transition-shadow">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-sm bg-blue-100 text-blue-900 px-2 py-1 rounded">{tech}</span>
                ))}
              </div>
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-400 hover:underline"
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-green-400 hover:underline"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
