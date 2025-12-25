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
    "C": { icon: Code2, color: "text-blue-600", bg: "bg-blue-100" },
    "C++": { icon: Cpu, color: "text-purple-600", bg: "bg-purple-100" },
    "Python": { icon: Terminal, color: "text-yellow-600", bg: "bg-yellow-100" },
    "Java": { icon: Coffee, color: "text-red-600", bg: "bg-red-100" },
    "JavaScript": { icon: Sparkles, color: "text-amber-600", bg: "bg-amber-100" },
    "HTML5": { icon: FileCode2, color: "text-orange-600", bg: "bg-orange-100" },
    "CSS3": { icon: Palette, color: "text-blue-500", bg: "bg-blue-100" },
    "SQL": { icon: Database, color: "text-gray-600", bg: "bg-gray-100" },
    
    // Frameworks
    "React.js": { icon: Atom, color: "text-cyan-600", bg: "bg-cyan-100" },
    "Node.js": { icon: Circle, color: "text-green-600", bg: "bg-green-100" },
    "Express.js": { icon: Zap, color: "text-gray-700", bg: "bg-gray-100" },
    "Bootstrap": { icon: Package, color: "text-purple-600", bg: "bg-purple-100" },
    "Tailwind CSS": { icon: Wind, color: "text-teal-600", bg: "bg-teal-100" },
    
    // Tools
    "Git": { icon: GitBranch, color: "text-orange-600", bg: "bg-orange-100" },
    "GitHub": { icon: Github, color: "text-gray-800", bg: "bg-gray-100" },
    "MongoDB": { icon: Leaf, color: "text-green-600", bg: "bg-green-100" },
    "MySQL": { icon: Fish, color: "text-blue-600", bg: "bg-blue-100" },
    "AWS": { icon: Cloud, color: "text-amber-600", bg: "bg-amber-100" },
    "Docker": { icon: Container, color: "text-blue-500", bg: "bg-blue-100" },
    "VS Code": { icon: FileCode, color: "text-blue-600", bg: "bg-blue-100" },
    "Jupyter Notebook": { icon: Book, color: "text-orange-600", bg: "bg-orange-100" },
    "Arduino IDE": { icon: Wrench, color: "text-teal-600", bg: "bg-teal-100" },
    "MongoDB Compass": { icon: Compass, color: "text-green-600", bg: "bg-green-100" },
    
    // Technologies
    "REST APIs": { icon: Plug, color: "text-indigo-600", bg: "bg-indigo-100" },
    "CI/CD": { icon: RefreshCw, color: "text-purple-600", bg: "bg-purple-100" },
    "Cloud Deployment": { icon: CloudUpload, color: "text-sky-600", bg: "bg-sky-100" },
    "Testing/Unit Testing": { icon: TestTube, color: "text-pink-600", bg: "bg-pink-100" },
    "Linux/Bash": { icon: Monitor, color: "text-gray-700", bg: "bg-gray-100" },
    "Object-Oriented Programming": { icon: Target, color: "text-red-600", bg: "bg-red-100" },
    "Operating Systems": { icon: HardDrive, color: "text-slate-600", bg: "bg-slate-100" },
    "Computer Networking": { icon: Network, color: "text-blue-600", bg: "bg-blue-100" },
    "DBMS": { icon: BarChart3, color: "text-emerald-600", bg: "bg-emerald-100" },
    "Data Structures": { icon: Library, color: "text-violet-600", bg: "bg-violet-100" },
    "Algorithms": { icon: Calculator, color: "text-fuchsia-600", bg: "bg-fuchsia-100" },
  };

  const SkillCard = ({ name, icon }) => {
    const iconData = iconMap[name] || { icon: Code2, color: "text-gray-600", bg: "bg-gray-100" };
    const IconComponent = iconData.icon;
    
    return (
      <div className="card p-4 flex flex-col items-center gap-3 text-center hover:scale-105 hover:shadow-xl transition-all duration-300 group">
        <div className={`p-3 rounded-xl ${iconData.bg} group-hover:scale-110 transition-transform duration-300`}>
          <IconComponent className={`w-8 h-8 ${iconData.color}`} />
        </div>
        <p className="font-semibold text-gray-800 text-sm">{name}</p>
      </div>
    );
  };

  const SkillCategory = ({ title, skillList }) => (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">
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
      className="section-container bg-gray-50"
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
