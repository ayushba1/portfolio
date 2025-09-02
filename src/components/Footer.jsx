import React, { useEffect, useState } from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowUp, FaSun, FaMoon } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const checkScrollTop = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <footer className={`py-10 mt-20 relative transition-all duration-500 ${darkMode ? "bg-gradient-to-r from-black via-blue-900 to-black text-white" : "bg-gray-100 text-gray-900"}`}>
      <div className="container mx-auto px-4 text-center">
        {/* Navigation */}
        <div className="flex justify-center gap-6 mb-6 flex-wrap text-sm sm:text-base">
          {["home", "about", "projects", "skills", "timeline", "contact"].map((item) => (
            <ScrollLink
              key={item}
              to={item}
              smooth
              duration={500}
              className="hover:text-blue-400 cursor-pointer capitalize"
            >
              {item}
            </ScrollLink>
          ))}
        </div>

        {/* Social Links */}
        <h3 className="text-2xl font-semibold mb-4">Connect With Me</h3>
        <div className="flex justify-center space-x-6 text-2xl mb-6">
          <a href="https://linkedin.com/in/ayush1007" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
            <FaLinkedin />
          </a>
          <a href="https://github.com/ayushba1" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
            <FaGithub />
          </a>
          <a href="mailto:youremail@example.com" className="hover:text-blue-400">
            <FaEnvelope />
          </a>
        </div>

        {/* Theme Toggle */}
        <div className="flex justify-center items-center mb-6">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Copyright */}
        <p className="text-sm">&copy; {new Date().getFullYear()} Ayush Kumar. All rights reserved.</p>

        {/* Scroll to Top Button */}
        {showScroll && (
          <ScrollLink
            to="home"
            smooth
            duration={500}
            className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-800 text-white p-3 rounded-full shadow-lg cursor-pointer z-50"
          >
            <FaArrowUp />
          </ScrollLink>
        )}
      </div>
    </footer>
  );
};

export default Footer;
