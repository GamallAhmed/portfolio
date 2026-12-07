/**
 * All portfolio content lives here, so updating the site
 * means editing data — not hunting through templates.
 */

export interface SocialLink {
  label: string;
  icon: string;
  url: string;
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
}

export type ProjectCategory = 'Angular' | 'JavaScript';

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  category: ProjectCategory;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface Highlight {
  icon: string;
  title: string;
  subtitle: string;
}

export const PROFILE = {
  firstName: 'Gamal',
  lastName: 'Ahmed',
  email: 'gamalahmedmohammed404@gmail.com',
  resumeUrl: 'https://drive.google.com/uc?export=download&id=19OaLGxey1Frlyt6X4ZZwOe9yvH5t29cp',
  roles: ['Front-End Developer', 'Angular Specialist', 'Technical Instructor', 'AI Automation Builder'],
  yearsTeaching: 2,
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/GamallAhmed' },
  { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/gamal-ahmed-55b11722a/' },
  { label: 'Email', icon: 'fa-solid fa-envelope', url: `mailto:${PROFILE.email}` },
];

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const HIGHLIGHTS: Highlight[] = [
  { icon: 'fa-solid fa-graduation-cap', title: 'Computer Science', subtitle: 'Helwan University' },
  { icon: 'fa-solid fa-chalkboard-user', title: '2+ Years Teaching', subtitle: 'Technical Instructor' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Front-End',
    icon: 'fa-solid fa-layer-group',
    description: 'Building fast, accessible and responsive interfaces.',
    skills: [
      { name: 'Angular', icon: 'fa-brands fa-angular', color: '#dd0031' },
      { name: 'TypeScript', icon: 'fa-solid fa-code', color: '#3178c6' },
      { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#f7df1e' },
      { name: 'RxJS', icon: 'fa-solid fa-rotate', color: '#e535ab' },
      { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#e34f26' },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#2965f1' },
      { name: 'Tailwind', icon: 'fa-solid fa-wind', color: '#38bdf8' },
      { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#7952b3' },
      { name: 'Sass', icon: 'fa-brands fa-sass', color: '#cc6699' },
    ],
  },
  {
    title: 'AI & Back-End',
    icon: 'fa-solid fa-brain',
    description: 'Automating workflows and wiring apps to data.',
    skills: [
      { name: 'AI Automation', icon: 'fa-solid fa-robot', color: '#4ade80' },
      { name: 'n8n', icon: 'fa-solid fa-network-wired', color: '#ea4b71' },
      { name: 'C#', icon: 'fa-solid fa-hashtag', color: '#9b4f96' },
      { name: '.NET', icon: 'fa-brands fa-microsoft', color: '#512bd4' },
      { name: 'REST APIs', icon: 'fa-solid fa-server', color: '#14b8a6' },
      { name: 'SQL Server', icon: 'fa-solid fa-database', color: '#60a5fa' },
    ],
  },
  {
    title: 'Tools & Design',
    icon: 'fa-solid fa-screwdriver-wrench',
    description: 'Shipping clean code with a solid workflow.',
    skills: [
      { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f05032' },
      { name: 'GitHub', icon: 'fa-brands fa-github', color: 'var(--fg)' },
      { name: 'Figma', icon: 'fa-brands fa-figma', color: '#a259ff' },
    ],
  },
];

export const PROJECTS: Project[] = [
{
  title: 'Taskly',
  description: 'Modern task management SPA with Drag & Drop, Analytics dashboard, Dark Mode, and LocalStorage persistence.',
  imageUrl: 'images/projects/taskly-linkedin.png',    
  techStack: ['Angular 22', 'Tailwind v4', 'Signals', 'Chart.js', 'CDK'],
  category: 'Angular',
  liveUrl: 'https://taskly-gamal.vercel.app',
  githubUrl: 'https://github.com/GamallAhmed/taskFlow',    
  featured: true,
},
  {
    title: 'Social Connect',
    description: 'Feature-rich social media SPA with real-time interactions, JWT auth, and Angular Signals.',
    imageUrl: 'images/projects/social-connect.svg',
    techStack: ['Angular 22', 'Tailwind', 'Signals', 'JWT'],
    category: 'Angular',
    liveUrl: 'https://gamallahmed.github.io/mySocialApp-ng22/',
    githubUrl: 'https://github.com/GamallAhmed/mySocialApp-ng22',
    featured: true,
  },
  {
    title: 'MyAmzoon E-Commerce',
    description: 'Zoneless Angular architecture e-commerce SPA integrated with RESTful APIs for dynamic data.',
    imageUrl: 'images/projects/my-amzoon-ecommerce.svg',
    techStack: ['Angular 22', 'Zoneless', 'REST API'],
    category: 'Angular',
    liveUrl: 'https://gamallahmed.github.io/my-store/home',
    githubUrl: 'https://github.com/GamallAhmed/my-store',
    featured: true,
  },
  {
    title: 'Fresh Cart',
    description: 'E-commerce SPA with Stripe payment processing, dynamic product management, and responsive UI.',
    imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop',
    techStack: ['Angular 17', 'Stripe', 'TypeScript'],
    category: 'Angular',
    liveUrl: 'https://gamallahmed.github.io/fresh-cart-ecommerce/',
    githubUrl: 'https://github.com/GamallAhmed/fresh-cart-ecommerce',
  },
  {
    title: 'Game Over',
    description: 'Interactive gaming website using Bootstrap and JavaScript with external APIs for dynamic data.',
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1000&auto=format&fit=crop',
    techStack: ['HTML', 'CSS', 'Bootstrap', 'JS'],
    category: 'JavaScript',
    liveUrl: 'https://gamallahmed.github.io/GameOverTask/',
    githubUrl: 'https://github.com/GamallAhmed/GameOverTask',
  },
  {
    title: 'Online Store',
    description: 'Single Page Application integrated with RESTful APIs for dynamic data handling.',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop',
    techStack: ['Angular 17', 'TypeScript', 'API'],
    category: 'Angular',
  },
  {
    title: 'Yummy',
    description: 'Responsive food website with dynamic meal search, filtering by categories, and external API integration.',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop',
    techStack: ['JavaScript', 'API', 'HTML/CSS'],
    category: 'JavaScript',
  },
 
];

export const TOTAL_SKILLS = SKILL_GROUPS.reduce((sum, g) => sum + g.skills.length, 0);
