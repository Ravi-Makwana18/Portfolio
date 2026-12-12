// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { about } from '../data/portfolioData';
import { Database, Cloud, Code2, Award, Sparkles } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  const highlightIcons = [Database, Cloud, Code2, Award, Sparkles];

  return (
    <section
      id="about"
      className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-b from-white via-slate-50/60 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 pt-6 pb-12 sm:pt-8 sm:pb-14 scroll-mt-16 overflow-hidden transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-primary-200/25 dark:bg-primary-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 bg-sky-200/25 dark:bg-sky-500/10 rounded-full blur-3xl" />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight text-center mb-6 sm:mb-8">
          About Me
        </h2>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Description & 5 Highlights */}
          <motion.div variants={itemVariants} className="md:col-span-7 space-y-4">
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {about.description}
            </p>

            <div className="space-y-2.5">
              {about.highlights.map((highlight, index) => {
                const IconComponent = highlightIcons[index % highlightIcons.length];
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-500/50 hover:bg-primary-50/40 dark:hover:bg-slate-800/80 transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-950/60 border border-primary-100 dark:border-primary-800/60 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-snug font-medium">
                      {highlight}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[340px] mx-auto">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white dark:border-slate-800 ring-1 ring-slate-200/80 dark:ring-slate-700/80 bg-slate-100 dark:bg-slate-800">
                <img
                  src="/profile.png"
                  alt="Ravi Makwana"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback placeholder if image doesn't exist */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-primary-600 to-sky-500 flex items-center justify-center"
                  style={{ display: 'none' }}
                >
                  <div className="text-center text-white p-6">
                    <div className="text-5xl mb-3">👨‍💻</div>
                    <p className="text-lg font-semibold">Ravi Makwana</p>
                  </div>
                </div>
              </div>

              {/* Subtle Indigo/Sky ambient glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary-400/25 to-sky-400/25 dark:from-primary-500/20 dark:to-sky-500/20 -z-10 blur-xl" />

              {/* Status Caption Pill */}
              <div className="mt-4 flex justify-center">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Research Intern @ CloudThat
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
