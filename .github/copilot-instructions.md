# Portfolio Website - AI Coding Agent Guidelines

## Project Overview

A modern React portfolio SPA built with Vite, Tailwind CSS, Framer Motion, and React Scroll. Single-page application with smooth scrolling navigation, dark/light theme toggle, and EmailJS contact form integration.

## Architecture & Key Patterns

### Component Structure
- **Single Page Layout**: All sections (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Education`, `Contact`) are mounted simultaneously in `App.jsx`
- **Smooth Scrolling**: Uses `react-scroll` library with `<Link>` components in Navbar for navigation (not React Router)
- **Theme Management**: Global dark/light mode via `ThemeContext.jsx` using React Context API
- **Data Separation**: All content lives in `src/data/portfolioData.js` - components are presentational only

### Styling Approach
- **Tailwind v4**: Uses `@tailwind` directives in `index.css` with custom utility classes defined in `@layer components`
- **Dark Mode**: Implemented via Tailwind's `dark:` variant with class-based strategy (`darkMode: 'class'`)
- **Custom Classes**: See `index.css` for reusable classes like `.section-container`, `.section-title`, `.btn-primary`, `.card`
- **Responsive**: Mobile-first design using Tailwind breakpoints (`sm:`, `md:`, `lg:`)

### Animation Patterns
- **Framer Motion**: All sections use consistent animation patterns via `variants` objects
  - `containerVariants`: Parent with `staggerChildren` for sequential animations
  - `itemVariants`: Children with `hidden`/`visible` states
- **Scroll Triggers**: `react-intersection-observer` triggers animations when sections enter viewport
- **Hover Effects**: Use `whileHover` on interactive elements (cards, buttons)

### State Management
- **Theme**: Global via Context (`ThemeContext.jsx`)
- **Form State**: Local state in `Contact.jsx` with controlled inputs
- **No Router**: App uses hash/ID-based scrolling, not route-based navigation

## Development Workflows

### Adding New Content
1. **Edit Data First**: All content changes go in `src/data/portfolioData.js`
2. **Projects**: Add to `projects` array with image path, tech stack, links
3. **Skills**: Update skill categories with name and emoji icon
4. **Experience/Education**: Add entries to respective arrays

### Styling New Components
1. **Use Tailwind utilities** first (e.g., `bg-white dark:bg-gray-900`)
2. **Extract repeated patterns** to custom classes in `index.css` `@layer components`
3. **Follow existing color scheme**: Use `primary-*` colors (defined in `tailwind.config.js`)
4. **Dark mode**: Always add `dark:` variants for colors and backgrounds

### Adding Animations
```jsx
// Standard pattern used across all sections
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Apply to parent
<motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
  <motion.div variants={itemVariants}>...</motion.div>
</motion.div>
```

### EmailJS Setup
- Located in `Contact.jsx` - update `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY`
- Uses `@emailjs/browser` package
- Form state managed with `useState` for controlled inputs
- Status messages (success/error) shown via conditional rendering

## Critical Integration Points

### Navbar Smooth Scrolling
- Uses `react-scroll` `<Link>` component, NOT `<a>` tags or React Router
- Props: `to="section-id"`, `spy={true}`, `smooth={true}`, `offset={-70}`, `duration={500}`
- Section IDs must match `id` attribute on section elements

### Theme Toggle
- `ThemeContext.jsx` manages state, persists to `localStorage`
- Toggle adds/removes `dark` class on `<html>` element
- System preference detected on initial load via `window.matchMedia`

### Asset Management
- **Images**: Place in `public/projects/` folder, reference as `/projects/filename.jpg`
- **Resume**: Place at `public/resume.pdf`, linked in `Hero.jsx`
- **Icons**: Using `lucide-react` - import specific icons as components

## Commands & Build Process

```bash
npm run dev      # Vite dev server on http://localhost:5173
npm run build    # Production build to dist/
npm run preview  # Preview production build locally
```

### Build Output
- Static files in `dist/` folder
- No server-side rendering - fully static SPA
- Can be deployed to any static host (Vercel, Netlify, GitHub Pages)

## Common Customizations

### Changing Colors
Edit `tailwind.config.js` → `theme.extend.colors.primary` for brand colors

### Adding Navigation Items
1. Add section component to `App.jsx`
2. Add `{ name, to }` object to `navLinks` array in `Navbar.jsx`
3. Ensure section has matching `id` attribute

### Modifying Form Behavior
- Form submission logic in `Contact.jsx` `handleSubmit` function
- Error handling and status messages managed via `status` state
- Validation can be added before `emailjs.send()` call

## Conventions to Follow

- **Component Files**: PascalCase naming (e.g., `Hero.jsx`, `ProjectCard.jsx`)
- **Props Destructuring**: Destructure props in function parameters
- **Conditional Classes**: Use template literals with ternary operators
- **Icon Usage**: Import from `lucide-react`, use as `<IconName className="w-5 h-5" />`
- **Responsive Text**: Always provide size variants (e.g., `text-xl sm:text-2xl lg:text-3xl`)
- **Dark Mode**: ALWAYS add dark mode variants when using colors/backgrounds

## File References

- **Portfolio Content**: `src/data/portfolioData.js`
- **Theme Logic**: `src/context/ThemeContext.jsx`
- **Custom Tailwind Classes**: `src/index.css` (@layer components)
- **Color Palette**: `tailwind.config.js` (primary colors)
- **Animation Patterns**: See any component file (consistent across all)

## Known Limitations

- No backend - contact form requires EmailJS setup
- Images are placeholders by default - need to add actual project screenshots
- Experience/Education sections show placeholder if arrays are empty
- No routing/page transitions - single page only
