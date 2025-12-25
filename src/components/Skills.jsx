import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolioData';
import { 
  Code2, Cpu, Terminal, Coffee, Sparkles, FileCode2, Palette, Database,
  Atom, Circle, Zap, Package, Wind,
  GitBranch, Github, Leaf, Fish, Cloud, Container, FileCode, Book, Wrench, Compass,
  Plug, RefreshCw, CloudUpload, TestTube, Monitor, Target, HardDrive, Network, BarChart3, Library, Calculator
} from 'lucide-react';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  // Icon mapping with colors
  const iconMap = {
    // Languages
    "C": { icon: Code2, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
    "C++": { icon: Cpu, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-900/30" },
    "Python": { icon: Terminal, color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
    "Java": { icon: Coffee, color: "text-red-600 dark:text-red-400", bg: "bg-red-100 dark:bg-red-900/30" },
    "JavaScript": { icon: Sparkles, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100 dark:bg-amber-900/30" },
    "HTML5": { icon: FileCode2, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-100 dark:bg-orange-900/30" },
    "CSS3": { icon: Palette, color: "text-blue-500 dark:text-blue-300", bg: "bg-blue-100 dark:bg-blue-900/30" },
    "SQL": { icon: Database, color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-100 dark:bg-gray-900/30" },
    
    // Frameworks
    "React.js": { icon: Atom, color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-100 dark:bg-cyan-900/30" },
    "Node.js": { icon: Circle, color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-900/30" },
    "Express.js": { icon: Zap, color: "text-gray-700 dark:text-gray-300", bg: "bg-gray-100 dark:bg-gray-900/30" },
    "Bootstrap": { icon: Package, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-900/30" },
    "Tailwind CSS": { icon: Wind, color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-100 dark:bg-teal-900/30" },
    
    // Tools
    "Git": { icon: GitBranch, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-100 dark:bg-orange-900/30" },
    "GitHub": { icon: Github, color: "text-gray-800 dark:text-gray-200", bg: "bg-gray-100 dark:bg-gray-900/30" },
    "MongoDB": { icon: Leaf, color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-900/30" },
    "MySQL": { icon: Fish, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
    "AWS": { icon: Cloud, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100 dark:bg-amber-900/30" },
    "Docker": { icon: Container, color: "text-blue-500 dark:text-blue-300", bg: "bg-blue-100 dark:bg-blue-900/30" },
    "VS Code": { icon: FileCode, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
    "Jupyter Notebook": { icon: Book, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-100 dark:bg-orange-900/30" },
    "Arduino IDE": { icon: Wrench, color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-100 dark:bg-teal-900/30" },
    "MongoDB Compass": { icon: Compass, color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-900/30" },
    
    // Technologies
    "REST APIs": { icon: Plug, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-100 dark:bg-indigo-900/30" },
    "CI/CD": { icon: RefreshCw, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-900/30" },
    "Cloud Deployment": { icon: CloudUpload, color: "text-sky-600 dark:text-sky-400", bg: "bg-sky-100 dark:bg-sky-900/30" },
    "Testing/Unit Testing": { icon: TestTube, color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-100 dark:bg-pink-900/30" },
    "Linux/Bash": { icon: Monitor, color: "text-gray-700 dark:text-gray-300", bg: "bg-gray-100 dark:bg-gray-900/30" },
    "Object-Oriented Programming": { icon: Target, color: "text-red-600 dark:text-red-400", bg: "bg-red-100 dark:bg-red-900/30" },
    "Operating Systems": { icon: HardDrive, color: "text-slate-600 dark:text-slate-400", bg: "bg-slate-100 dark:bg-slate-900/30" },
    "Computer Networking": { icon: Network, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
    "DBMS": { icon: BarChart3, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
    "Data Structures": { icon: Library, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-100 dark:bg-violet-900/30" },
    "Algorithms": { icon: Calculator, color: "text-fuchsia-600 dark:text-fuchsia-400", bg: "bg-fuchsia-100 dark:bg-fuchsia-900/30" },
  };

  const SkillCard = ({ name, icon }) => {
    const iconData = iconMap[name] || { icon: Code2, color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-100 dark:bg-gray-900/30" };
    const IconComponent = iconData.icon;
    
    return (
      <div className="card p-4 flex flex-col items-center gap-3 text-center hover:scale-105 hover:shadow-xl transition-all duration-300 group">
        <div className={`p-3 rounded-xl ${iconData.bg} group-hover:scale-110 transition-transform duration-300`}>
          <IconComponent className={`w-8 h-8 ${iconData.color}`} />
        </div>
        <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm">{name}</p>
      </div>
    );
  };

  const SkillCategory = ({ title, skillList }) => (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        {title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {skillList.map((skill, index) => (
          <SkillCard key={index} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="skills"
      className="section-container bg-gray-50 dark:bg-gray-800"
    >
      <div ref={ref}>
        <h2 className="section-title">
          Skills & Technologies
        </h2>

        <div className="space-y-12">
          <SkillCategory title="Programming Languages" skillList={skills.languages} />
          <SkillCategory title="Frameworks & Libraries" skillList={skills.frameworks} />
          <SkillCategory title="Developer Tools" skillList={skills.tools} />
          <SkillCategory title="Technologies" skillList={skills.technologies} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
