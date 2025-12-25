import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../data/portfolioData';
import { ExternalLink, Github, Image, X } from 'lucide-react';
import { useState } from 'react';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.01,
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState(null);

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

  const ProjectCard = ({ project }) => (
    <div className="card overflow-hidden hover:-translate-y-2 transition-transform duration-300">
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden" style={{ background: 'linear-gradient(135deg, #9c7ef9 0%, #661ef7 100%)' }}>
        {/* Placeholder - Replace with actual project images */}
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center p-4">
            <p className="text-xl font-bold">{project.title}</p>
            {project.screenshots && project.screenshots.length > 0 && (
              <button
                onClick={() => openModal(project)}
                className="mt-4 flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-all mx-auto"
              >
                <Image className="w-4 h-4" />
                Photos
              </button>
            )}
          </div>
        </div>
        {/* Uncomment when you add images */}
        {/* <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover"
        /> */}
      </div>

      {/* Project Details */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {project.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-100 text-gray-800 dark:text-gray-800 rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        {project.features && (
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            {project.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary-600 dark:text-primary-400 mt-1">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Links */}
        <div className="flex gap-4 pt-4">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border-2 rounded-lg transition-colors"
              style={{ borderColor: '#ab88f2', color: '#ab88f2' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#ab88f2';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#ab88f2';
              }}
            >
              <ExternalLink className="w-4 h-4" />
              Live
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border-2 rounded-lg transition-colors"
              style={{ borderColor: '#ab88f2', color: '#ab88f2' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#ab88f2';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#ab88f2';
              }}
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="section-container bg-white dark:bg-gray-900">
      <div ref={ref}>
        <h2 className="section-title">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Modal for Screenshots */}
      {showModal && selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div 
            className="relative bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>

            {/* Modal Content */}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {selectedProject.title} - Screenshots
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedProject.screenshots?.map((screenshot, index) => (
                <div 
                  key={index} 
                  className="relative aspect-video rounded-lg overflow-hidden shadow-lg cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => openFullScreen(screenshot)}
                >
                  <img 
                    src={screenshot} 
                    alt={`${selectedProject.title} screenshot ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x600/9c7ef9/ffffff?text=Screenshot+' + (index + 1);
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
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={closeFullScreen}
        >
          <button
            onClick={closeFullScreen}
            className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <X className="w-8 h-8 text-white" />
          </button>
          <img 
            src={fullScreenImage} 
            alt="Full size screenshot"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Projects;
