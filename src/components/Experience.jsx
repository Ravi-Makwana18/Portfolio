// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 1, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  const ExperienceCard = ({ exp }) => (
    <motion.div
      variants={cardVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-primary-600 dark:border-l-primary-500 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 space-y-4"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
            {exp.role}
          </h3>
          <p className="text-base sm:text-lg text-primary-600 dark:text-primary-400 font-semibold">
            {exp.company}
          </p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-100 dark:border-primary-800/60 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
          <Briefcase className="w-5 h-5" />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-primary-500 dark:text-primary-400" />
          <span>{exp.duration}</span>
        </div>
        {exp.location && (
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary-500 dark:text-primary-400" />
            <span>{exp.location}</span>
          </div>
        )}
      </div>

      <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {exp.description.map((item, index) => (
          <li key={index} className="flex items-start gap-2.5">
            <span className="text-primary-600 dark:text-primary-400 font-bold mt-0.5 shrink-0">
              •
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {exp.technologies && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {exp.technologies.map((tech, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-primary-50 dark:hover:bg-primary-950/70 hover:text-primary-700 dark:hover:text-primary-300 hover:border-primary-200 dark:hover:border-primary-700 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );

  return (
    <section
      id="experience"
      className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-50 via-primary-50/35 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-6 pb-12 sm:pt-8 sm:pb-14 scroll-mt-16 border-t border-slate-200/60 dark:border-slate-800/80 overflow-hidden transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-primary-200/25 dark:bg-primary-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 bg-sky-200/25 dark:bg-sky-500/10 rounded-full blur-3xl" />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight text-center mb-6 sm:mb-8">
          Professional Experience
        </h2>

        {experience.length > 0 ? (
          <div className="space-y-5 max-w-4xl mx-auto">
            {experience.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/80 shadow-xs max-w-4xl mx-auto">
            <Briefcase className="w-12 h-12 mx-auto text-slate-400 mb-3" />
            <p className="text-slate-600 text-base">
              Update your experience in <code className="text-primary-600">src/data/portfolioData.js</code>
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Experience;
