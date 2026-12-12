// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { Code2, Database, Cloud, Sparkles, Globe, Wrench } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      items: skills.languages,
    },
    {
      title: 'Data Engineering & Big Data',
      icon: Database,
      items: skills.dataEngineering,
    },
    {
      title: 'Cloud Technologies',
      icon: Cloud,
      items: skills.cloud,
    },
    {
      title: 'AI & Data Science',
      icon: Sparkles,
      items: skills.ai,
    },
    {
      title: 'Web Technologies & Frameworks',
      icon: Globe,
      items: skills.web,
    },
    {
      title: 'Developer Tools & DevOps',
      icon: Wrench,
      items: skills.tools,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 1, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <section
      id="skills"
      className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-b from-white via-sky-50/30 to-slate-50/70 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 pt-6 pb-12 sm:pt-8 sm:pb-14 scroll-mt-16 border-t border-slate-200/60 dark:border-slate-800/80 overflow-hidden transition-colors duration-300"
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
          Skills & Technologies
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-primary-200 dark:hover:border-primary-500/50 transition-all duration-200 flex flex-col"
              >
                <div className="flex items-center gap-2.5 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-950/60 border border-primary-100 dark:border-primary-800/60 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 leading-snug">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-primary-50 dark:hover:bg-primary-950/70 hover:text-primary-700 dark:hover:text-primary-300 hover:border-primary-200 dark:hover:border-primary-700 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
