export const personalInfo = {
  name: "Ravi Makwana",
  role: "Software Engineer | Cloud Engineer | Data Engineer",
  headline: "Building scalable solutions with modern technologies",
  email: "ravimakwana8205@gmail.com",
  phone: "+91 6353728205",
  location: "Gujarat, India",
  github: "https://github.com/Ravi-Makwana18",
  linkedin: "https://www.linkedin.com/in/ravi-makwana1/",
  resumeLink: "/resume.pdf",
};

export const about = {
  description: `B.Tech CSE graduate from Nirma University with strong DSA, problem-solving, and MERN full-stack experience. Currently a Research Intern at CloudThat focusing on Python, Data Engineering, AWS, Big Data, and AI/ML & Generative AI—passionate about building scalable, data-driven software solutions.`,
  highlights: [
    "Data Engineering & Big Data: ETL/ELT pipelines, Data Lakes, Data Warehousing, PySpark & Apache Kafka",
    "AWS Cloud & Python: Amazon S3, AWS Glue, Redshift, Athena, Kinesis, Pandas & NumPy",
    "Full-Stack MERN Development: Scalable React.js, Node.js, Express.js & MongoDB applications",
    "Problem Solving & DSA: Codeforces Specialist (Max Rating 1484) & CodeChef 3-Star (Max Rating 1615)",
    "AI, ML & Generative AI fundamentals paired with Docker, CI/CD, Git & Linux",
  ],
};

export const skills = {
  languages: [
    { name: "C", icon: "⚡" },
    { name: "C++", icon: "⚡" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "🟨" },
    { name: "SQL", icon: "🗃️" },
  ],
  dataEngineering: [
    { name: "Apache Spark", icon: "✨" },
    { name: "PySpark", icon: "🔥" },
    { name: "Apache Kafka", icon: "📡" },
    { name: "ETL/ELT", icon: "🔄" },
    { name: "Data Warehousing", icon: "🏛️" },
    { name: "Data Lakes", icon: "🌊" },
  ],
  cloud: [
    { name: "AWS", icon: "☁️" },
    { name: "Amazon S3", icon: "🪣" },
    { name: "AWS Glue", icon: "🧩" },
    { name: "Amazon Athena", icon: "🔍" },
    { name: "Amazon Redshift", icon: "📊" },
    { name: "Amazon Kinesis", icon: "⚡" },
  ],
  ai: [
    { name: "Artificial Intelligence", icon: "🤖" },
    { name: "Machine Learning", icon: "🧠" },
    { name: "Generative AI", icon: "✨" },
    { name: "Pandas & NumPy", icon: "🐼" },
  ],
  web: [
    { name: "React.js", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express.js", icon: "🚂" },
    { name: "MongoDB", icon: "🍃" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "Tailwind CSS", icon: "💨" },
  ],
  tools: [
    { name: "Git", icon: "🔀" },
    { name: "GitHub", icon: "🐙" },
    { name: "REST APIs", icon: "🔌" },
    { name: "CI/CD", icon: "🔄" },
    { name: "Docker", icon: "🐳" },
    { name: "Linux/Bash", icon: "🐧" },
    { name: "VS Code", icon: "💻" },
    { name: "Jupyter Notebook", icon: "📓" },
    { name: "MongoDB Compass/Atlas", icon: "🧭" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Ethos Bank - Banking System",
    category: "Full-Stack MERN",
    description: "Full-stack banking application with secure authentication, real-time transaction management, and comprehensive database handling for 100+ records.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    image: "/ethos-bank-1.png",
    features: [
      "Secure OTP verification for user authentication",
      "Real-time transaction processing and updates",
      "Responsive frontend with 30% improved load time",
      "Comprehensive database with 100+ records",
    ],
    liveLink: "https://ethosbank.vercel.app/",
    githubLink: "",
    screenshots: [
      "/ethos-bank-1.png",
      "/ethos-bank-2.png",
      "/ethos-bank-3.png",
      "/ethos-bank-4.png",
      "/ethos-bank-5.png",
      "/ethos-bank-6.png",
    ],
  },
  {
    id: 3,
    title: "Memory-Craft",
    category: "OS Visualization",
    description: "Interactive visualization tool for memory allocation algorithms including First Fit, Next Fit, Best Fit, and Worst Fit.",
    techStack: ["React.js", "JavaScript", "CSS3"],
    image: "/memory-craft-1.png",
    features: [
      "Real-time algorithm visualization",
      "Support for multiple allocation strategies",
      "Dynamic and static partitioning",
      "Educational interface for learning OS concepts",
    ],
    liveLink: "https://memory-craft-pink.vercel.app/",
    githubLink: "https://github.com/Ravi-Makwana18/Memory-Craft",
    screenshots: [
      "/memory-craft-1.png",
      "/memory-craft-2.png",
      "/memory-craft-3.png",
      "/memory-craft-4.png",
    ],
  },
  {
    id: 4,
    title: "Typing Blitz Arena",
    category: "Web App",
    description: "Web-based typing speed test application with dynamic word selection and real-time performance tracking.",
    techStack: ["HTML5", "CSS3", "JavaScript", "MongoDB"],
    image: "/typing-blitz-1.png",
    features: [
      "Dynamic word selection (basic/hard modes)",
      "Real-time score display (30s/60s modes)",
      "Performance tracking with database integration",
      "Accuracy and speed metrics",
    ],
    liveLink: "https://typing-blitz-arena.vercel.app/",
    githubLink: "https://github.com/Ravi-Makwana18/Typing-Blitz-Arena",
    screenshots: [
      "/typing-blitz-1.png",
      "/typing-blitz-2.png",
      "/typing-blitz-3.png",
      "/typing-blitz-4.png",
      "/typing-blitz-5.png",
      "/typing-blitz-6.png",
    ],
  },
  {
    id: 5,
    title: "Arduino Snake Game",
    category: "Embedded · C++",
    description: "Embedded Snake game on Arduino UNO with LED matrix display and real-time score tracking on 16x2 LCD.",
    techStack: ["C++", "Arduino UNO"],
    image: "/snake-game-1.png",
    features: [
      "LED matrix game graphics",
      "Button-based intuitive controls",
      "Dynamic snake data structure",
      "Real-time score display on LCD",
    ],
    liveLink: "",
    githubLink: "https://github.com/Ravi-Makwana18/Snake-Game",
    screenshots: ["/snake-game-1.png"],
  },
];

export const experience = [
  {
    id: 1,
    role: "Research Intern",
    company: "CloudThat",
    duration: "July 2026 – Present",
    location: "India",
    description: [
      "Developing Python programming and data processing skills, with exposure to Pandas, NumPy, and data manipulation.",
      "Learning Data Engineering concepts, including ETL/ELT pipelines, Data Lakes, Data Warehousing, and Medallion Architecture.",
      "Studying AWS services for data engineering, including Amazon S3, AWS Glue, Amazon Redshift, Amazon Kinesis, and Amazon Athena.",
      "Exploring Apache Spark, PySpark, and Kafka for distributed data processing and real-time data streaming, along with fundamentals of AI, ML, and Generative AI.",
    ],
    technologies: [
      "Python",
      "Pandas & NumPy",
      "ETL/ELT & Data Lakes",
      "AWS (S3, Glue, Redshift, Kinesis, Athena)",
      "Apache Spark & PySpark",
      "Apache Kafka",
      "AI / ML & GenAI",
    ],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Institute of Technology, Nirma University",
    duration: "September 2022 – July 2026",
    location: "Ahmedabad, Gujarat",
    grade: "Grade: 7.98 / 10.0",
    highlights: [
      "Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Object-Oriented Programming, Software Project Management, Full Stack Web Development",
      "Strong foundation in software engineering, problem-solving, and data-driven system design",
    ],
  },
];

export const achievements = [
  {
    id: 1,
    title: "Codeforces Specialist",
    metric: "Max Rating 1484",
    detail: "Top 10% · Rank 246 / 15K+",
  },
  {
    id: 2,
    title: "CodeChef 3-Star",
    metric: "Max Rating 1615",
    detail: "Rank 369 / 4K+ (Starters 150)",
  },
  {
    id: 3,
    title: "Codeforces Div. 2",
    metric: "Global Rank 1512",
    detail: "Among 7K+ in Round 977",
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
