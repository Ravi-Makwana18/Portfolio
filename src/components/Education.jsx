// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { education, achievements } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award, Trophy } from 'lucide-react';

const Education = () => {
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

  const EducationCard = ({ edu }) => (
    <motion.div
      variants={cardVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-primary-600 dark:border-l-primary-500 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 space-y-4"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
            {edu.degree}
          </h3>
          <p className="text-base sm:text-lg text-primary-600 dark:text-primary-400 font-semibold">
            {edu.institution}
          </p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-100 dark:border-primary-800/60 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
          <GraduationCap className="w-5 h-5" />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-primary-500 dark:text-primary-400" />
          <span>{edu.duration}</span>
        </div>
        {edu.location && (
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary-500 dark:text-primary-400" />
            <span>{edu.location}</span>
          </div>
        )}
        {edu.grade && (
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-primary-500 dark:text-primary-400" />
            <span className="font-medium text-slate-700 dark:text-slate-200">{edu.grade}</span>
          </div>
        )}
      </div>

      {edu.highlights && (
        <ul className="space-y-2 pt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {edu.highlights.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="text-primary-600 dark:text-primary-400 font-bold mt-0.5 shrink-0">
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );

  return (
    <section
      id="education"
      className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-b from-white via-primary-50/35 to-slate-50/70 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-6 pb-12 sm:pt-8 sm:pb-14 scroll-mt-16 border-t border-slate-200/60 dark:border-slate-800/80 overflow-hidden transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-sky-200/25 dark:bg-sky-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 bg-primary-200/25 dark:bg-primary-500/10 rounded-full blur-3xl" />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight text-center mb-6 sm:mb-8">
          Education
        </h2>

        {education.length > 0 ? (
          <div className="space-y-6 max-w-4xl mx-auto">
            {education.map((edu) => (
              <EducationCard key={edu.id} edu={edu} />
            ))}

            {achievements.length > 0 && (
              <motion.div variants={cardVariants} className="pt-2">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                    Competitive Programming & Achievements
                  </h3>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 items-stretch">
                  {achievements.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-xs hover:border-primary-200 dark:hover:border-primary-500/50 hover:shadow-sm transition-all duration-200 flex flex-col items-center text-center justify-start h-full"
                    >
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-50 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                        {item.title}
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 mt-2.5">
                        {item.metric}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs max-w-4xl mx-auto">
            <GraduationCap className="w-12 h-12 mx-auto text-slate-400 mb-3" />
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Update your education in <code className="text-primary-600 dark:text-primary-400">src/data/portfolioData.js</code>
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Education;
