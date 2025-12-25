import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { about } from '../data/portfolioData';
import { Settings, Database, Plug, Smartphone, Cloud } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="section-container bg-white dark:bg-gray-900">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {about.description}
            </p>

            <div className="space-y-3">
              {about.highlights.map((highlight, index) => {
                // Different icon for each highlight
                const icons = [
                  <Settings className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />,
                  <Database className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />,
                  <Plug className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1" />,
                  <Smartphone className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />,
                  <Cloud className="w-6 h-6 text-pink-600 dark:text-pink-400 flex-shrink-0 mt-1" />,
                ];
                
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-start gap-3 group"
                  >
                    <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                      {icons[index % icons.length]}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{highlight}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image/Visual Element */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Main image container with border and shadow */}
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
                <img 
                  src="/profile.jpg" 
                  alt="Ravi Makwana" 
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback placeholder if image doesn't exist */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center" style={{ display: 'none' }}>
                  <div className="text-center text-white p-8">
                    <div className="text-6xl mb-4">👨‍💻</div>
                    <p className="text-xl font-semibold">Ravi Makwana</p>
                    <p className="text-sm mt-2 opacity-80">
                      Add profile.jpg to the public folder
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Decorative border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 -z-10 blur-xl opacity-30"></div>
            </div>
            
            {/* Decorative floating elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-300 dark:bg-blue-700 rounded-full opacity-20 blur-2xl animate-pulse"></div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-purple-300 dark:bg-purple-700 rounded-full opacity-20 blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
