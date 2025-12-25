import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });

  const ExperienceCard = ({ exp }) => (
    <div
      className="card p-6 space-y-4 relative border-l-4 border-blue-600 dark:border-blue-400"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {exp.role}
          </h3>
          <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
            {exp.company}
          </p>
        </div>
        <div className="absolute top-6 right-6 p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
          <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{exp.duration}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{exp.location}</span>
        </div>
      </div>

      <ul className="space-y-2">
        {exp.description.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
          >
            <span className="text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0">
              •
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {exp.technologies && (
        <div className="flex flex-wrap gap-2 pt-2">
          {exp.technologies.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-100 text-gray-800 dark:text-gray-800 rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section
      id="experience"
      className="section-container bg-gray-50 dark:bg-gray-800"
    >
      <div ref={ref}>
        <h2 className="section-title">
          Professional Experience
        </h2>

        {experience.length > 0 ? (
          <div className="space-y-6 max-w-4xl mx-auto">
            {experience.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-12 bg-white dark:bg-gray-900 rounded-xl shadow-lg"
          >
            <Briefcase className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Update your experience in <code className="text-primary-600 dark:text-primary-400">src/data/portfolioData.js</code>
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
