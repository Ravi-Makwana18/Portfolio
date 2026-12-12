// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, MessageSquare, Code2, Cloud, Database, Globe } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useState, useEffect } from 'react';

const Hero = () => {
  const roles = [
    { text: 'Software Engineer', icon: Code2 },
    { text: 'Cloud Engineer', icon: Cloud },
    { text: 'Data Engineer', icon: Database },
    { text: 'Web Developer', icon: Globe }
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ☀️';
    if (hour < 18) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  };

  const [greeting, setGreeting] = useState(getGreeting());

  useEffect(() => {
    // Update greeting every minute
    const interval = setInterval(() => {
      setGreeting(getGreeting());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex].text;
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseDuration = 2000;

    if (!isDeleting && displayedText === currentRole) {
      // Pause before deleting
      const timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayedText === '') {
      // Move to next role
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    // Type or delete character
    const timeout = setTimeout(() => {
      setDisplayedText(prev => {
        if (isDeleting) {
          return prev.slice(0, -1);
        } else {
          return currentRole.slice(0, prev.length + 1);
        }
      });
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  const CurrentIcon = roles[currentRoleIndex].icon;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 via-primary-50/50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-16 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-primary-200/40 dark:bg-primary-500/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 bg-sky-200/40 dark:bg-sky-500/15 rounded-full blur-3xl" />

      <div className="section-container text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-700/80 shadow-xs text-sm sm:text-base text-primary-600 dark:text-primary-400 font-medium"
          >
            <span>Hi, {greeting} - I&apos;m</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
            style={{ fontFamily: '"Bona Nova SC", serif' }}
          >
            {personalInfo.name}
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-3 text-xl sm:text-2xl md:text-3xl text-slate-700 dark:text-slate-300 min-h-[3rem]"
            style={{ fontFamily: '"Jersey 10", sans-serif', fontWeight: 400 }}
          >
            <CurrentIcon className="w-7 h-7 sm:w-8 sm:h-8 text-primary-600 dark:text-primary-400" />
            <span>
              {displayedText}
              <span className="animate-pulse text-primary-600 dark:text-primary-400">|</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            {personalInfo.headline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
          >
            <button
              type="button"
              onClick={scrollToContact}
              className="btn-primary flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5" />
              Get in Touch
            </button>
            <a
              href="/resume.pdf"
              download="Ravi_Makwana_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 justify-center mt-8"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-500/60 rounded-full shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-500/60 rounded-full shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:ravimakwana8205@gmail.com"
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-500/60 rounded-full shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              aria-label="Email"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = 'mailto:ravimakwana8205@gmail.com';
              }}
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12"
          >
            <button
              type="button"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Scroll to About section"
              className="w-6 h-10 border-2 border-slate-300 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-400 rounded-full mx-auto flex justify-center transition-colors cursor-pointer"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 bg-primary-500 dark:bg-primary-400 rounded-full mt-2"
              />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
