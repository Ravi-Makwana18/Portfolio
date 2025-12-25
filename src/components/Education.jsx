import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });

  const EducationCard = ({ edu }) => (
    <div
      className="card p-6 space-y-4 relative border-l-4 border-blue-600 dark:border-blue-400"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {edu.degree}
          </h3>
          <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
            {edu.institution}
          </p>
        </div>
        <div className="absolute top-6 right-6 p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
          <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{edu.duration}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{edu.location}</span>
        </div>
        {edu.grade && (
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span>{edu.grade}</span>
          </div>
        )}
      </div>

      {edu.highlights && (
        <ul className="space-y-2 pt-2">
          {edu.highlights.map((item, index) => (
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
      )}
    </div>
  );

  return (
    <section id="education" className="section-container bg-white dark:bg-gray-900">
      <div ref={ref}>
        <h2 className="section-title">
          Education
        </h2>

        {education.length > 0 ? (
          <div className="space-y-6 max-w-4xl mx-auto">
            {education.map((edu) => (
              <EducationCard key={edu.id} edu={edu} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg"
          >
            <GraduationCap className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Update your education in <code className="text-primary-600 dark:text-primary-400">src/data/portfolioData.js</code>
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;
