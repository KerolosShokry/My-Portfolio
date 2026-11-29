import type { IconType } from 'react-icons';
import {
  VscAccount,
  VscCode,
  VscEdit,
  VscGithubAlt,
  VscFiles,
  VscMail,
  VscSettings,
  VscTools,
  VscVscode,
} from 'react-icons/vsc';
import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

import { Project } from '@/types';

// Everything personal about the portfolio lives here. Edit this file to make
// the template your own; pages and components read from it.

export const profile = {
  name: 'Kerolos Shokry',
  role: 'Front-End Developer & Hardware Enthusiast',
  currentPosition: 'Front-End Developer & PC Hardware Enthusiast',
  location: 'Cairo, Egypt',
  siteUrl: 'https://github.com/KerolosShokry',
  ogImage: 'https://avatars.githubusercontent.com/u/KerolosShokry',
  repository: 'https://github.com/KerolosShokry/portfolio',
  metaDescription:
    'Kerolos Shokry is a Front-End Developer and PC Hardware Enthusiast building performant web experiences and exploring digital heritage.',
  ogDescription:
    'Front-End Developer crafting robust web experiences with a passion for performance, digital heritage, and open-source.',
  keywords: [
    'kerolos shokry',
    'kerolos',
    'shokry',
    'front-end developer',
    'web developer portfolio',
    'pc hardware',
    'cairo university',
    'archaeological information systems',
    'vscode-portfolio',
  ],
  intro:
    'Crafting robust web experiences with a deep passion for system performance, antiquities digitization, open-source utilities, and lightweight game dev.',
  bio: [
    "As a Front-End Developer with a deep background in PC Hardware, I have a unique perspective on building efficient systems. I strive to build websites that are as powerful as the hardware they run on.",
    'Currently studying in the Archaeological Information Systems Department at the Faculty of Archaeology, Cairo University, combining modern digital web standards with the cultural heritage domain.',
  ],
  beyondCode:
    'Beyond coding, I enjoy building and optimizing PCs, exploring digital heritage, and creating lightweight games and interactive experiments.',
};

export interface Social {
  id: string;
  handle: string;
  href: string;
}

export const socials: Social[] = [
  {
    id: 'email',
    handle: 'Kirollosshukri@gmail.com',
    href: 'mailto:Kirollosshukri@gmail.com',
  },
  {
    id: 'github',
    handle: 'KerolosShokry',
    href: 'https://github.com/KerolosShokry',
  },
  {
    id: 'linkedin',
    handle: 'kerolos-shokry5',
    href: 'https://www.linkedin.com/in/kerolos-shokry5',
  },
  {
    id: 'instagram',
    handle: '@kerolosshukri',
    href: 'https://www.instagram.com/kerolosshukri',
  },
  {
    id: 'facebook',
    handle: 'kerolos.shukry.2025',
    href: 'https://www.facebook.com/kerolos.shukry.2025/',
  },
];

export const getSocial = (id: string) => socials.find(s => s.id === id);

export interface Experience {
  role: string;
  company?: string;
  period: string;
  highlights?: string[];
  description?: string;
}

export const experience: Experience[] = [
  {
    role: 'Front-End Developer',
    period: 'Present',
    highlights: [
      'Building responsive, performant web applications with modern front-end technologies',
      'Creating digital experiences that blend clean UI with strong performance',
      'Developing open-source utilities and interactive web projects',
    ],
  },
  {
    role: 'Archaeological Information Systems Student',
    company: 'Faculty of Archaeology, Cairo University',
    period: 'Current',
    description:
      'Combining modern digital web standards with the cultural heritage domain, focusing on digitization and accessible heritage experiences.',
  },
];

// Your skills, shown as installed extensions in the Extensions view. Each one
// gets a detail page at /extensions/<id>.
export interface Extension {
  id: string;
  name: string;
  publisher: string;
  category: string;
  icon: IconType;
  // Brand color for the icon
  color: string;
  // One-liner shown in the extensions list
  description: string;
  // Longer write-up shown on the extension's detail page
  details?: string;
  // Shown where VS Code shows the version, e.g. "4 years"
  experience?: string;
}

export const extensions: Extension[] = [
  {
    id: 'html5',
    name: 'HTML5',
    publisher: 'W3C',
    category: 'Frontend',
    icon: SiHtml5,
    color: '#e34f26',
    description: 'Semantic structure and modern markup.',
    details:
      'I use semantic HTML5 to build accessible, well-structured interfaces that form a solid foundation for every project.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    publisher: 'W3C',
    category: 'Frontend',
    icon: SiCss,
    color: '#264de4',
    description: 'Flexbox, Grid, and responsive UI styling.',
    details:
      'I craft responsive layouts and polished interfaces using modern CSS, including Flexbox, Grid, and animations.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    publisher: 'Ecma International',
    category: 'Frontend',
    icon: SiJavascript,
    color: '#f7df1e',
    description: 'DOM manipulation, logic, and interactive experiences.',
    details:
      'JavaScript powers the interactivity in my projects, from UI behavior to game logic and dynamic web experiences.',
  },
  {
    id: 'python',
    name: 'Python',
    publisher: 'Python Software Foundation',
    category: 'Languages',
    icon: SiPython,
    color: '#3776ab',
    description: 'Fundamentals and scripting.',
    details:
      'I use Python for scripting, fundamentals, and problem-solving, building a strong programming foundation beyond the web.',
  },
  {
    id: 'cpp',
    name: 'C++',
    publisher: 'ISO',
    category: 'Languages',
    icon: SiCplusplus,
    color: '#00599c',
    description: 'Object-oriented programming fundamentals.',
    details:
      'C++ strengthened my understanding of object-oriented programming, memory, and performance-conscious development.',
  },
  {
    id: 'pc-hardware',
    name: 'PC Hardware',
    publisher: 'Kerolos Shokry',
    category: 'Tools',
    icon: VscTools,
    color: '#e6b450',
    description: 'Building, diagnostics, and optimization.',
    details:
      'With a deep background in PC hardware, I understand system performance from the ground up—building rigs, diagnosing issues, and optimizing for real-world workloads.',
  },
];

export const getExtension = (id: string) => extensions.find(e => e.id === id);

// Extension names grouped by category, in the order they're listed above
export const skills = extensions.reduce<Record<string, string[]>>(
  (groups, { category, name }) => {
    (groups[category] ??= []).push(name);
    return groups;
  },
  {}
);

export const writing = [
  { name: 'GitHub', href: 'https://github.com/KerolosShokry' },
];

export const projects: Project[] = [
  {
    title: 'Heritage Hub',
    description:
      'A platform that brings together famous historical sites in one place, helping users explore Egyptian heritage locations and tickets.',
    logo: '/logos/heritage-hub.svg',
    link: 'https://heritage-hub-eg.vercel.app/',
    slug: 'heritage-hub',
    tag: 'Web App',
  },
  {
    title: 'UNCRACKED',
    description:
      'Web application that recommends legal, safe, and open-source alternatives to proprietary software packages.',
    logo: '/logos/uncracked.svg',
    link: 'https://uncracked.vercel.app/',
    slug: 'uncracked',
    tag: 'Web App',
  },
  {
    title: 'The Lost Archive',
    description:
      "The Lost Archive: Egypt's Ruined Records — uncovering, documenting, and digitizing historical remnants and heritage files.",
    logo: '/logos/lost-archive.svg',
    link: 'https://the-lost-archive-eg.vercel.app/',
    slug: 'the-lost-archive',
    tag: 'Archive',
  },
  {
    title: 'OVERDOSE STORE',
    description:
      'Dedicated computer hardware and gaming gear platform showcasing components, technical specs, and accessories.',
    logo: '/logos/overdose-store.svg',
    link: 'https://overdose-hardware.vercel.app/',
    slug: 'overdose-store',
    tag: 'E-Commerce',
  },
  {
    title: 'Despresso Tech',
    description:
      'Professional PC building, hardware compatibility checks, and diagnostic portal designed for custom rigs and power users.',
    logo: '/logos/despresso-tech.svg',
    link: 'https://despresso-tech.vercel.app/',
    slug: 'despresso-tech',
    tag: 'Diagnostics',
  },
  {
    title: 'DESPRESSO STUDIO',
    description:
      'Showcase hub for indie games, interactive experiments, and desktop entertainment creations.',
    logo: '/logos/despresso-studio.svg',
    link: 'https://despresso-games.vercel.app/',
    slug: 'despresso-studio',
    tag: 'Game Studio',
  },
  {
    title: 'Tablia.',
    description:
      'Tablia 🍽️ - An authentic Egyptian fine dining experience web showcase crafted with responsive visual aesthetics.',
    logo: '/logos/tablia.svg',
    link: 'https://tablia-flame.vercel.app/',
    slug: 'tablia',
    tag: 'Frontend UI',
  },
  {
    title: 'Tic Tac Toe Game',
    description:
      'Interactive 2D game built using Godot Engine with customizable rules, turns, and real-time game status tracking.',
    logo: '/logos/tic-tac-toe.svg',
    link: 'https://despresso-studio.itch.io/tic-tac-toe-game',
    slug: 'tic-tac-toe-game',
    tag: 'Game',
  },
  {
    title: 'The Guessing Game',
    description:
      'A logic-based interactive game developed with JavaScript challenging players to find secret numbers with live feedback.',
    logo: '/logos/guess-game.svg',
    link: 'https://guess-game-woad.vercel.app/',
    slug: 'guess-game',
    tag: 'JavaScript',
  },
  {
    title: 'Tricky Bird',
    description:
      'Fast-paced 2D arcade bird navigation game implementing procedural obstacles, collision physics, and scoring logic.',
    logo: '/logos/tricky-bird.svg',
    link: 'https://github.com/KerolosShokry/Tricky-Bird',
    slug: 'tricky-bird',
    tag: 'Lua / Love2D',
  },
  {
    title: 'Pong Game',
    description:
      'Classic retro Pong arcade implementation recreating paddle mechanics, collision detection, and AI opponent behavior.',
    logo: '/logos/pong-game.svg',
    link: 'https://github.com/KerolosShokry/PongGame',
    slug: 'pong-game',
    tag: 'Lua / Love2D',
  },
];

export interface Route {
  path: string;
  label: string;
  // Activity bar and command palette icon
  icon: IconType;
  // Where the route's icon sits in the activity bar, if at all
  activityBar?: 'top' | 'bottom';
  // Second key of the "G <key>" navigation chord
  shortcut?: string;
  // Routes with a file appear in the explorer and tabs bar
  file?: {
    name: string;
    icon: string;
  };
}

export const routes: Route[] = [
  {
    path: '/',
    label: 'Home',
    icon: VscFiles,
    activityBar: 'top',
    shortcut: 'h',
    file: { name: 'home.tsx', icon: '/logos/react_icon.svg' },
  },
  {
    path: '/about',
    label: 'About',
    icon: VscAccount,
    activityBar: 'bottom',
    shortcut: 'a',
    file: { name: 'about.html', icon: '/logos/html_icon.svg' },
  },
  {
    path: '/contact',
    label: 'Contact',
    icon: VscMail,
    activityBar: 'top',
    shortcut: 'c',
    file: { name: 'contact.css', icon: '/logos/css_icon.svg' },
  },
  {
    path: '/projects',
    label: 'Projects',
    icon: VscCode,
    activityBar: 'top',
    shortcut: 'p',
    file: { name: 'projects.js', icon: '/logos/js_icon.svg' },
  },
  {
    path: '/articles',
    label: 'Articles',
    icon: VscEdit,
    activityBar: 'top',
    shortcut: 'r',
    file: { name: 'articles.json', icon: '/logos/json_icon.svg' },
  },
  {
    path: '/github',
    label: 'GitHub',
    icon: VscGithubAlt,
    activityBar: 'top',
    shortcut: 'g',
    file: { name: 'github.md', icon: '/logos/markdown_icon.svg' },
  },
  {
    path: '/settings',
    label: 'Settings',
    icon: VscSettings,
    activityBar: 'bottom',
    shortcut: 's',
  },
];

export const fileRoutes = routes.filter(
  (route): route is Route & { file: NonNullable<Route['file']> } =>
    route.file !== undefined
);
