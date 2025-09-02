// /src/components/About.jsx

import { FaLinkedin, FaGithub } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="w-full bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* Left Side - Text */}
        <div className="w-full md:w-1/2 text-left animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            I'm <span className="font-semibold text-blue-600">Ayush Kumar</span>, a final-year Mechanical Engineering student at <strong>NIT Puducherry</strong>.
            I specialize in building full-stack web apps using the <strong>MERN stack</strong> and enjoy solving DSA problems.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Passionate about technology and innovation, I aim to create meaningful software that makes a difference.
          </p>

          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/ayush1007" target="_blank" rel="noreferrer" className="text-blue-600 text-2xl hover:scale-110 transition">
              <FaLinkedin />
            </a>
            <a href="https://github.com/ayushba1" target="_blank" rel="noreferrer" className="text-gray-800 text-2xl hover:scale-110 transition">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
  src="/ayush_photo.jpg"
  alt="Ayush Kumar"
  className="w-72 h-72 rounded-full object-cover shadow-lg border-4 border-blue-500"
/>

        </div>
      </div>
    </section>
  );
};

export default About;
