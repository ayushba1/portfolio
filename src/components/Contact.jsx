import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <div
      id="contact"
      className="w-full min-h-screen bg-gradient-to-b from-black via-gray-900 to-blue-950 text-white px-4 py-20"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold  mb-10  text-center ">
          Contact
        </h2>

        <form
          action="https://getform.io/f/your-form-endpoint" // Replace with your actual endpoint
          method="POST"
          className="flex flex-col gap-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="bg-transparent border-2 border-gray-300 rounded-md p-3 focus:outline-none focus:border-blue-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="bg-transparent border-2 border-gray-300 rounded-md p-3 focus:outline-none focus:border-blue-500"
          />
          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
            className="bg-transparent border-2 border-gray-300 rounded-md p-3 focus:outline-none focus:border-blue-500"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md text-white font-semibold transition duration-300 w-fit mx-auto"
          >
            Send Message
          </button>
        </form>

        {/* Social Media Icons */}
        <div className="mt-10 flex justify-center gap-8 text-2xl">
          <a
            href="https://linkedin.com/in/ayush1007"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/ayushba1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.instagram.com/_ayush_1709?igsh=MTRlamg4cHN5Z3dueA==&utm_source=ig_contact_invite"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition duration-300"
          >
            <FaInstagram />
          </a>
          <a
            href="mailto:ayushkumar6274136@gmail.com"
            className="hover:text-red-400 transition duration-300"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
