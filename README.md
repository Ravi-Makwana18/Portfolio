# Portfolio Website - Ravi Makwana

A modern, fully responsive personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Features smooth animations, dark/light mode toggle, and a professional design showcasing projects, skills, experience, and education.

## 🚀 Features

- ✨ Modern & Clean UI/UX Design
- 📱 Fully Responsive (Mobile, Tablet, Desktop)
- 🌓 Dark/Light Mode Toggle
- ⚡ Fast Performance with Vite
- 🎨 Smooth Animations with Framer Motion
- �� Contact Form with EmailJS Integration
- 🎯 Single Page Application with Smooth Scrolling
- 🎭 Reusable Components
- 🔄 Easy to Customize

## 📦 Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Smooth Scrolling:** React Scroll
- **Email Service:** EmailJS
- **Intersection Observer:** React Intersection Observer

## 📁 Project Structure

\`\`\`
Portfolio/
├── public/
│   ├── projects/          # Project images (add your screenshots here)
│   └── resume.pdf         # Your resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx     # Navigation bar with theme toggle
│   │   ├── Hero.jsx       # Hero section with CTA
│   │   ├── About.jsx      # About me section
│   │   ├── Skills.jsx     # Skills showcase
│   │   ├── Projects.jsx   # Projects portfolio
│   │   ├── Experience.jsx # Work experience
│   │   ├── Education.jsx  # Education details
│   │   ├── Contact.jsx    # Contact form
│   │   └── Footer.jsx     # Footer component
│   ├── context/
│   │   └── ThemeContext.jsx # Dark/Light theme context
│   ├── data/
│   │   └── portfolioData.js # All portfolio content
│   ├── App.jsx            # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── .github/
│   └── copilot-instructions.md # AI coding agent guidelines
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies
└── README.md            # This file
\`\`\`

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Install Dependencies

\`\`\`bash
npm install
\`\`\`

### Configure Your Portfolio Content

Edit \`src/data/portfolioData.js\` to add your personal information:

- Update \`personalInfo\` with your name, role, email, phone, links
- Modify \`about\` section with your description
- Add/update \`skills\` with your technologies
- Update \`projects\` with your actual projects
- Add \`experience\` entries with your work history
- Update \`education\` with your academic background

### Add Your Assets

- Add your resume PDF to \`public/resume.pdf\`
- Add project screenshots to \`public/projects/\` folder
- (Optional) Add your profile photo

### Configure EmailJS (for Contact Form)

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Update \`src/components/Contact.jsx\` with your credentials

### Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit \`http://localhost:5173\`

## 🚀 Deployment

### Build for Production

\`\`\`bash
npm run build
\`\`\`

### Deploy to Vercel (Recommended)

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

### Other Options

- Netlify: Drag \`dist/\` folder to Netlify Drop
- GitHub Pages: Use gh-pages package
- Any static hosting service

## 👨‍💻 Author

**Ravi Makwana**
- GitHub: [@Ravi-Makwana18](https://github.com/Ravi-Makwana18)
- LinkedIn: [Ravi Makwana](https://www.linkedin.com/in/ravi-makwana1/)

---

**Built with ❤️ using React + Vite**
