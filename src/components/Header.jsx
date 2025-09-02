import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // Install lucide-react for icons

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Name */}
          <div className="flex-shrink-0 text-2xl font-bold text-indigo-600">
            Ayush Kumar
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <a
              href="#home"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Home
            </a>
            <a
              href="#projects"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Contact
            </a>
            <a
              href="#timeline"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Timeline
            </a>
            <a
              href="/resume.pdf"
              download
              className="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700 transition"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col items-start px-4 py-4 space-y-2">
            <a
              href="#home"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Home
            </a>
            <a
              href="#projects"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Contact
            </a>
            <a
              href="#timeline"
              className="text-gray-700 hover:text-indigo-600 font-medium"
            >
              Timeline
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              className="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700 transition mt-2"
            >
              Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
