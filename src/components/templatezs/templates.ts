export interface Project {
  title: string;
  description: string;
  link?: string;
  tech?: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface CustomSectionItem {
  name: string;
  issuer?: string;
  date?: string;
  description?: string;
}

export interface CustomSection {
  title: string;
  items: CustomSectionItem[];
}

export interface PortfolioDetails {
  personal: {
    name: string;
    title: string;
    email: string;
    phone?: string;
    whatsapp?: string;
    location?: string;
    avatar?: string;
    bio?: string;
    socials?: {
      github?: string;
      linkedin?: string;
      twitter?: string;
      instagram?: string;
      website?: string;
    };
  };
  skills: string[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  customSections?: CustomSection[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  isPremium: boolean;
  theme: string;
  thumbnail: string;
}

export const TEMPLATES: Template[] = [
  {
    id: 'template-1',
    name: 'Minimalist Grid',
    description: 'Clean typography, ample white space, monochromatic layout, and subtle hover animations.',
    isPremium: false,
    theme: 'Minimalistic',
    thumbnail: 'minimalist'
  },
  {
    id: 'template-2',
    name: 'GSAP Flow Scroll',
    description: 'Smooth scroll transitions, large card overlays, page reveals, and high-impact interactions.',
    isPremium: false,
    theme: 'GSAP Smooth Scroll',
    thumbnail: 'gsap'
  },
  {
    id: 'template-3',
    name: 'Parallax Space',
    description: 'Deep spatial background parallax layers moving smoothly with scrolling.',
    isPremium: false,
    theme: 'Parallax Scrolling',
    thumbnail: 'parallax'
  },
  {
    id: 'template-4',
    name: 'Neumorphic Soft',
    description: 'Beautiful, tactile neumorphic buttons and cards with light/dark depth styling.',
    isPremium: false,
    theme: 'Neumorphism',
    thumbnail: 'neumorphic'
  },
  {
    id: 'template-5',
    name: 'Claymorphic Pop',
    description: 'Vibrant pastel design with thick puffy clay-like cards and outer soft glows.',
    isPremium: false,
    theme: 'Claymorphism',
    thumbnail: 'claymorphic'
  },
  {
    id: 'template-11',
    name: 'Retro Terminal',
    description: 'Classic green-on-black command line interface layout, CRT phosphor glow styling, and monospace tags.',
    isPremium: false,
    theme: 'CRT Terminal',
    thumbnail: 'retro-terminal'
  },
  {
    id: 'template-6',
    name: '3D Cursor Tilt',
    description: 'Interactive cards that tilt dynamically relative to your mouse cursor with particles.',
    isPremium: true,
    theme: '3D Elements',
    thumbnail: '3d-tilt'
  },
  {
    id: 'template-7',
    name: 'Glassmorphic Frost',
    description: 'Frosted glass panels, colorful floating blurred backdrops, and glowing keyframes.',
    isPremium: true,
    theme: 'Glassmorphism',
    thumbnail: 'glassmorphic'
  },
  {
    id: 'template-8',
    name: 'Cyberpunk Neon',
    description: 'Dark grid background, neon glowing pink/cyan highlights, and glitch scanning lines.',
    isPremium: true,
    theme: 'Neon / Cyberpunk',
    thumbnail: 'cyberpunk'
  },
  {
    id: 'template-9',
    name: 'Aesthetic Dark Serif',
    description: 'Elegant luxury portfolio featuring serif headings, deep colors, and sleek transitions.',
    isPremium: true,
    theme: 'Aesthetic Dark',
    thumbnail: 'aesthetic-serif'
  },
  {
    id: 'template-10',
    name: 'Modular Bento Grid',
    description: 'Interactive layout using flexible widget boxes that adapt dynamically on hover.',
    isPremium: true,
    theme: 'Bento Grid',
    thumbnail: 'bento'
  },
  {
    id: 'template-12',
    name: 'Editorial Dark Serif',
    description: 'Luxury publishing layouts with oversized serif titles, charcoal backgrounds, and fine accent borders.',
    isPremium: true,
    theme: 'Editorial Dark',
    thumbnail: 'editorial-dark'
  },
  {
    id: 'template-13',
    name: '3D Interactive Character',
    description: 'Immersive experience with a responsive 3D character that follows your mouse movements, rich GSAP scroll triggers, and active physics elements.',
    isPremium: true,
    theme: '3D Character Model',
    thumbnail: 'threed-portfolio'
  }
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioDetails = {
  personal: {
    name: 'Alex Mercer',
    title: 'Full Stack Web Developer & Designer',
    email: 'alex.mercer@example.com',
    phone: '+1 (555) 019-2834',
    whatsapp: '+15550192834',
    location: 'San Francisco, CA',
    bio: 'I craft high-performance, visually stunning web applications at the intersection of design and engineering. Specialized in Next.js, WebGL, and interactive interfaces.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      website: 'https://example.com'
    }
  },
  skills: [
    'React & Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js & Express',
    'Supabase & PostgreSQL',
    'Three.js / WebGL',
    'Framer Motion',
    'GraphQL'
  ],
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'InnovateTech Solutions',
      duration: '2023 - Present',
      description: 'Lead developer for high-traffic SaaS landing page and editor. Integrated key payment flows and optimized core rendering speeds by 40% using SSR.'
    },
    {
      role: 'Frontend Developer',
      company: 'Creative Labs',
      duration: '2021 - 2023',
      description: 'Developed immersive web portfolios, promotional assets, and interactive web tools. Collaborated with UI designers to implement custom CSS systems and GSAP effects.'
    }
  ],
  projects: [
    {
      title: 'VibeCanvas - Interactive Art Board',
      description: 'A collaborative real-time drawing tool with canvas filters, export options, and custom brush designs.',
      link: 'https://github.com',
      tech: ['React', 'HTML5 Canvas', 'WebSockets', 'Tailwind']
    },
    {
      title: 'ApexShop - E-Commerce Platform',
      description: 'A full-featured e-commerce system with Stripe subscriptions, search filters, and dashboard analytics.',
      link: 'https://github.com',
      tech: ['Next.js', 'PostgreSQL', 'Stripe', 'Zustand']
    }
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'Stanford University',
      year: '2017 - 2021'
    }
  ],
  customSections: [
    {
      title: 'Certifications',
      items: [
        {
          name: 'AWS Certified Solutions Architect',
          issuer: 'Amazon Web Services',
          date: '2024'
        },
        {
          name: 'Interactive Web Animations Certificate',
          issuer: 'GSAP Academy',
          date: '2023'
        }
      ]
    }
  ]
};
