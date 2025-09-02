import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaProjectDiagram, FaBriefcase } from 'react-icons/fa';

const timelineEvents = [
  {
    title: 'Class 10 - 90%',
    date: '2018',
    description: "Completed 10th from St. Karen's High School, Patna.",
    icon: <FaGraduationCap />,
    category: 'Education',
  },
  {
    title: 'Class 12 - 80%',
    date: '2020',
    description: 'Completed 12th from Prakash Punj Public School.',
    icon: <FaGraduationCap />,
    category: 'Education',
  },
  {
    title: 'NIT Puducherry - Mechanical Engineering - 8.1 CGPA',
    date: '2022 - Present',
    description: 'Currently pursuing B.Tech with 8.1 CGPA.',
    icon: <FaGraduationCap />,
    category: 'Education',
  },
  {
    title: 'Internship at Tata Steel',
    date: '2024',
    description: 'Completed a summer internship at Tata Steel, gaining hands-on experience in the industry.',
    icon: <FaBriefcase />,
    category: 'Internship',
  },
  {
    title: 'Myntra Frontend Clone',
    date: '2025',
    description: 'Built a responsive frontend clone of Myntra using React and Tailwind.',
    icon: <FaProjectDiagram />,
    category: 'Project',
  },
  {
    title: 'Spotify Clone',
    date: '2025',
    description: 'Developed a MERN stack music streaming platform.',
    icon: <FaProjectDiagram />,
    category: 'Project',
  },
  {
    title: 'College Fest Management System',
    date: '2025',
    description: 'Built a fullstack system for managing college fest events, logins, and payments.',
    icon: <FaProjectDiagram />,
    category: 'Project',
  },
];

const Timeline = () => {
  return (
    <div id="timeline" className="bg-gradient-to-r from-black to-blue-950 text-white py-20 px-4">
     <div className="text-center mb-16">
  <h2 className="text-4xl font-bold inline-block  ">
    Timeline
  </h2>
</div>

      <div className="relative max-w-6xl mx-auto">
        <div className="border-l-2 border-blue-500 absolute h-full left-1/2 transform -translate-x-1/2"></div>

        {timelineEvents.map((event, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`mb-12 flex flex-col md:flex-row items-center justify-between w-full ${
                isLeft ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-5/12 px-4">
                <div className=" bg-opacity-10 backdrop-blur-md rounded-lg px-6 py-4 shadow-md">
                  <h3 className="bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-blue-700 transition-shadow"><p>{event.title}</p><p>{event.date}</p></h3>
                  <p className="text-white">{event.description}</p>
                  <span className="text-xs inline-block mt-3 px-3 py-1 bg-blue-600 text-white rounded-full">
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="z-10 flex items-center justify-center w-10 h-10 bg-blue-500 text-white rounded-full shadow-lg">
                {event.icon}
              </div>

              <div className="hidden md:block w-5/12"></div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
