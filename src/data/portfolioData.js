export const personalInfo = {
  name: "Ravi Makwana",
  role: "Software Engineer | Data Engineer | Web Developer",
  headline: "Building scalable solutions with modern technologies",
  email: "ravimakwana8205@gmail.com",
  phone: "+91 6353728205",
  location: "Gujarat, India",
  github: "https://github.com/Ravi-Makwana18",
  linkedin: "https://www.linkedin.com/in/ravi-makwana1/",
  resumeLink: "/resume.pdf",
};

export const about = {
  description: `I am a Computer Science engineering student with strong proficiency in full-stack web development using the MERN stack. I have experience building scalable web applications, developing RESTful APIs, and optimizing performance. I maintain a solid foundation in Data Structures & Algorithms and focus on delivering reliable, maintainable software solutions.`,
  highlights: [
    "Full-stack web development using MERN stack",
    "Database design, management, and optimization",
    "RESTful API development and system integration",
    "Building responsive, user-focused web interfaces",
    "Deployment, CI/CD, and version control with Git",
  ],
};

export const skills = {
  languages: [
    { name: "C++", icon: "⚡" },
    { name: "Python", icon: "🐍" },
    { name: "Java", icon: "☕" },
    { name: "JavaScript", icon: "🟨" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "SQL", icon: "🗃️" },
  ],
  frameworks: [
    { name: "React.js", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express.js", icon: "🚂" },
    { name: "Tailwind CSS", icon: "💨" },
  ],
  tools: [
    { name: "Git", icon: "🔀" },
    { name: "GitHub", icon: "🐙" },
    { name: "MongoDB", icon: "🍃" },
    { name: "MySQL", icon: "🐬" },
    { name: "AWS", icon: "☁️" },
    { name: "VS Code", icon: "💻" },
    { name: "Jupyter Notebook", icon: "📓" },
  ],
  technologies: [
    { name: "REST APIs", icon: "🔌" },
    { name: "Linux/Bash", icon: "🐧" },
    { name: "Object-Oriented Programming", icon: "🎯" },
    { name: "Operating Systems", icon: "💾" },
    { name: "Computer Networking", icon: "🌐" },
    { name: "DBMS", icon: "📊" },
    { name: "Data Structures", icon: "📚" },
    { name: "Algorithms", icon: "🧮" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Ethos Bank - Banking System",
    description: "Full-stack banking application with secure authentication, real-time transaction management, and comprehensive database handling for 100+ records.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    image: "/projects/ethos-bank.jpg", // Add actual image to public/projects folder
    features: [
      "Secure OTP verification for user authentication",
      "Real-time transaction processing and updates",
      "Responsive frontend with 30% improved load time",
      "Comprehensive database with 100+ records",
    ],
    liveLink: "https://ethosbank.vercel.app/",
    githubLink: "",
    screenshots: [
      "/projects/ethos-bank-1.jpg",
      "/projects/ethos-bank-2.jpg",
      "/projects/ethos-bank-3.jpg",
      "/projects/ethos-bank-4.jpg",
      "/projects/ethos-bank-5.jpg",
      "/projects/ethos-bank-6.jpg",
    ],
  },
  {
    id: 2,
    title: "Digital School Platform",
    description: "Role-based educational management system for admins, teachers, and students with comprehensive modules for academic management.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    image: "/projects/digital-school.jpg",
    features: [
      "Secure role-based access control",
      "Student progress tracking and attendance",
      "Teacher performance management",
      "Admin dashboard for comprehensive oversight",
    ],
    liveLink: "https://digital-school-platform-7z5x.vercel.app/",
    githubLink: "https://github.com/Ravi-Makwana18/Digital-School-Platform",
    screenshots: [
      "/projects/digital-school-1.jpg",
      "/projects/digital-school-2.jpg",
      "/projects/digital-school-3.jpg",
      "/projects/digital-school-4.jpg",
      "/projects/digital-school-5.jpg",
      "/projects/digital-school-6.jpg",
    ],
  },
  {
    id: 3,
    title: "Memory-Craft",
    description: "Interactive visualization tool for memory allocation algorithms including First Fit, Next Fit, Best Fit, and Worst Fit.",
    techStack: ["React.js", "JavaScript", "CSS3"],
    image: "/projects/memory-craft.jpg",
    features: [
      "Real-time algorithm visualization",
      "Support for multiple allocation strategies",
      "Dynamic and static partitioning",
      "Educational interface for learning OS concepts",
    ],
    liveLink: "https://memory-craft-pink.vercel.app/",
    githubLink: "https://github.com/Ravi-Makwana18/Memory-Craft",
    screenshots: [
      "/projects/memory-craft-1.jpg",
      "/projects/memory-craft-2.jpg",
      "/projects/memory-craft-3.jpg",
      "/projects/memory-craft-4.jpg",
      "/projects/memory-craft-5.jpg",
      "/projects/memory-craft-6.jpg",
    ],
  },
  {
    id: 4,
    title: "Typing Blitz Arena",
    description: "Web-based typing speed test application with dynamic word selection and real-time performance tracking.",
    techStack: ["HTML5", "CSS3", "JavaScript", "MongoDB"],
    image: "/projects/typing-blitz.jpg",
    features: [
      "Dynamic word selection (basic/hard modes)",
      "Real-time score display (30s/60s modes)",
      "Performance tracking with database integration",
      "Accuracy and speed metrics",
    ],
    liveLink: "https://typing-blitz-arena.vercel.app/",
    githubLink: "https://github.com/Ravi-Makwana18/Typing-Blitz-Arena",
    screenshots: [
      "/projects/typing-blitz-1.jpg",
      "/projects/typing-blitz-2.jpg",
      "/projects/typing-blitz-3.jpg",
    ],
  },
  {
    id: 5,
    title: "Arduino Snake Game",
    description: "Embedded Snake game on Arduino UNO with LED matrix display and real-time score tracking on 16x2 LCD.",
    techStack: ["C++", "Arduino UNO"],
    image: "/projects/snake-game.jpg",
    features: [
      "LED matrix game graphics",
      "Button-based intuitive controls",
      "Dynamic snake data structure",
      "Real-time score display on LCD",
    ],
    liveLink: "",
    githubLink: "https://github.com/Ravi-Makwana18/Snake-Game",
    screenshots: [
      "/projects/snake-game-1.jpg",
      "/projects/snake-game-2.jpg",
    ],
  },
];

export const experience = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "IT Hub Software Solutions",
    duration: "May 2025 - June 2025",
    location: "India",
    description: [
      "Developed and optimized full-stack web modules using MongoDB, Express.js, React.js, and Node.js, enhancing data consistency and scalability",
      "Designed and integrated RESTful APIs for real-time communication between frontend and backend, improving response speed by 25%",
      "Built interactive and responsive UI components in React.js, improving frontend performance and usability",
      "Assisted in deployment, Git-based version control, and debugging of production builds, gaining hands-on DevOps experience",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "RESTful APIs", "Git"],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology in Computer Science",
    institution: "Institute of Technology, Nirma University",
    duration: "Sep 2022 - July 2026",
    location: "Ahmedabad, Gujarat",
    grade: "CGPA: 7.98/10.0",
    highlights: [
      "Relevant coursework: Operating System, Object Oriented Programming, Computer Network, Data Structures, Algorithms, Database Management, Web Technologies",
      "Strong foundation in software development and engineering principles",
      "Hands-on experience with modern programming languages and frameworks",
    ],
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Ravi-Makwana18",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ravi-makwana1/",
    icon: "Linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/r.m_1809?igsh=MWFpNXZvbjJzbGp1",
    icon: "Instagram",
  },
  {
    name: "Email",
    url: "mailto:ravimakwana8205@gmail.com",
    icon: "Mail",
  },
];
