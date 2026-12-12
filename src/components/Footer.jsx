import { Link } from 'react-scroll';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', to: 'about' },
    { name: 'Experience', to: 'experience' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Education', to: 'education' },
    { name: 'Contact', to: 'contact' },
  ];

  const getSocialIcon = (iconName) => {
    if (iconName === 'Github') return Github;
    if (iconName === 'Linkedin') return Linkedin;
    if (iconName === 'Instagram') return Instagram;
    return Mail;
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative">
      <div className="h-0.5 w-full bg-gradient-to-r from-primary-600 via-sky-500 to-primary-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="text-lg font-bold text-white tracking-tight">
              {personalInfo.name}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {personalInfo.role}
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-5 gap-y-2"
          >
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                offset={-70}
                duration={500}
                className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => {
              const IconComponent = getSocialIcon(social.icon);
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-primary-500/60 hover:bg-primary-600/15 flex items-center justify-center transition-all duration-200"
                >
                  <IconComponent className="w-4 h-4" />
                </a>
              );
            })}
            <Link
              to="hero"
              smooth={true}
              duration={500}
              aria-label="Back to top"
              className="w-9 h-9 rounded-lg bg-primary-600/20 border border-primary-500/40 text-primary-300 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-slate-800/80 mt-6 pt-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p>{personalInfo.email}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
