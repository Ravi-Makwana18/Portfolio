// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { ExternalLink, Github, Image, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (fullScreenImage) {
          setFullScreenImage(null);
        } else if (showModal) {
          setShowModal(false);
          setSelectedProject(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullScreenImage, showModal]);

  const openModal = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  const openFullScreen = (image) => {
    setFullScreenImage(image);
  };

  const closeFullScreen = () => {
    setFullScreenImage(null);
  };

  const ProjectCard = ({ project }) => {
    const coverImage = project.image || project.screenshots?.[0];

    return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-500/50 overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Project Header Banner */}
      <div className="relative h-36 overflow-hidden bg-gradient-to-br from-primary-600 to-sky-500 shrink-0">
        {coverImage && (
          <>
            <img
              src={coverImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-[2px] group-hover:scale-105 group-hover:blur-[1px] transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/75 via-primary-950/65 to-slate-900/75" />
          </>
        )}
        {project.category && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide bg-white/20 text-white backdrop-blur-xs rounded-full border border-white/25">
            {project.category}
          </span>
        )}
        <div className="relative z-10 h-full flex items-center justify-center text-white p-4">
          <div className="text-center">
            <p className="text-lg font-bold tracking-tight drop-shadow-xs">{project.title}</p>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="p-5 flex flex-col flex-grow space-y-3.5">
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2.5 py-0.5 text-xs bg-slate-50 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 rounded-lg font-medium hover:bg-primary-50 dark:hover:bg-primary-950/70 hover:text-primary-700 dark:hover:text-primary-300 hover:border-primary-200 dark:hover:border-primary-700 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        {project.features && (
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {project.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary-600 dark:text-primary-400 font-bold mt-0.5">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-2.5 pt-3 mt-auto border-t border-slate-100 dark:border-slate-800">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600 shadow-xs transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-primary-300 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950/60 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          )}
          {project.screenshots && project.screenshots.length > 0 && (
            <button
              type="button"
              onClick={() => openModal(project)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-primary-300 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950/60 hover:text-primary-700 dark:hover:text-primary-300 transition-colors cursor-pointer"
            >
              <Image className="w-3.5 h-3.5" />
              Screenshots
            </button>
          )}
        </div>
      </div>
    </div>
    );
  };

  return (
    <section
      id="projects"
      className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-50/70 via-primary-50/30 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 pt-6 pb-12 sm:pt-8 sm:pb-14 scroll-mt-16 border-t border-slate-200/60 dark:border-slate-800/80 overflow-hidden transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-primary-200/25 dark:bg-primary-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 bg-sky-200/25 dark:bg-sky-500/10 rounded-full blur-3xl" />
      <motion.div
        initial={{ opacity: 1, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.35 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight text-center mb-6 sm:mb-8">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </motion.div>

      {/* Modal for Screenshots */}
      {showModal && selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 dark:bg-slate-950/85 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-slate-700 dark:text-slate-200" />
            </button>

            {/* Modal Content */}
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-6">
              {selectedProject.title} - Screenshots
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedProject.screenshots?.map((screenshot, index) => (
                <div
                  key={index}
                  className="relative aspect-video rounded-lg overflow-hidden shadow-md border border-slate-200 dark:border-slate-700 cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => openFullScreen(screenshot)}
                >
                  <img
                    src={screenshot}
                    alt={`${selectedProject.title} screenshot ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x600/4f46e5/ffffff?text=Screenshot+' + (index + 1);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Image Viewer */}
      {fullScreenImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
          onClick={closeFullScreen}
        >
          <button
            type="button"
            onClick={closeFullScreen}
            aria-label="Close full screen viewer"
            className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10 cursor-pointer"
          >
            <X className="w-7 h-7 text-white" />
          </button>
          <img
            src={fullScreenImage}
            alt="Full size screenshot"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Projects;
