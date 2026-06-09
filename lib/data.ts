import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  LayoutTemplate,
  Link2,
  Mail,
  MonitorSmartphone,
  Palette,
  Phone,
  Rocket,
  Sparkles
} from "lucide-react";

export const profile = {
  name: "Vasanth Kumar",
  role: "Full Stack Developer",
  intro:
    "I build clean, responsive interfaces that feel fast, polished, and easy to use across devices.",
  objective:
    "Career objective: to grow as a frontend developer by creating production-ready web experiences with strong UI craft, reusable components, and reliable performance.",
  heroStatement:
    "I am a Computer Science (AI & ML) student passionate about building scalable web applications and AI-powered solutions. My primary focus is Full Stack Development using Next.js, React, TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL. I enjoy transforming ideas into real-world products by combining modern web technologies with artificial intelligence. I have built projects ranging from AI-powered fashion recommendation systems to full-stack e-commerce platforms, gaining hands-on experience in authentication, REST APIs, database design, SEO optimization, and responsive user interfaces. Currently, I am focused on strengthening my software engineering fundamentals, exploring AI integrations, and building production-ready applications that deliver meaningful user experiences.",
  email: "kvasanthk372@gmail.com",
  phone: "+91 7671878237",
  linkedIn: "https://linkedin.com/in/k-vasanth-kumar-4908112bb"
};

export const navItems = ["About", "Skills", "Services", "Projects", "Qualification", "Contact"];

export const skills = [
  {
    name: "Next.js",
    icon: "/skills/nextjs.svg",
    description: "App Router pages, optimized images, metadata, and fast production builds.",
    progress: 92
  },
  {
    name: "React.js",
    icon: "/skills/react.svg",
    description: "Reusable components, hooks, state, and polished interactive interfaces.",
    progress: 91
  },
  {
    name: "Node.js",
    icon: "/skills/nodejs.svg",
    description: "Server-side JavaScript for APIs, tooling, and full-stack application logic.",
    progress: 82
  },
  {
    name: "Express.js",
    icon: "/skills/express.svg",
    description: "REST APIs, middleware, routing, and lightweight backend services.",
    progress: 80
  },
  {
    name: "TypeScript",
    icon: "/skills/typescript.svg",
    description: "Strict, maintainable interfaces for safer frontend systems.",
    progress: 88
  },
  {
    name: "Tailwind CSS",
    icon: "/skills/tailwindcss.svg",
    description: "Responsive UI systems with precise spacing, color, and motion states.",
    progress: 94
  },
  {
    name: "PostgreSQL",
    icon: "/skills/postgresql.svg",
    description: "Relational schema design, queries, and reliable production data flows.",
    progress: 78
  },
  {
    name: "MongoDB",
    icon: "/skills/mongodb.svg",
    description: "Document databases for flexible application data and fast iteration.",
    progress: 76
  }
];

export const services = [
  {
    title: "Frontend Development",
    icon: Code2,
    description: "Modern interfaces built with reusable components and clean TypeScript architecture."
  },
  {
    title: "Responsive Web Design",
    icon: MonitorSmartphone,
    description: "Layouts that stay sharp, readable, and conversion-ready on every screen size."
  },
  {
    title: "Landing Page Development",
    icon: LayoutTemplate,
    description: "Premium landing pages with smooth motion, strong hierarchy, and fast loading."
  },
  {
    title: "Business Website Development",
    icon: BriefcaseBusiness,
    description: "Professional websites that help brands present services, projects, and contact flows clearly."
  }
];

export const projects = [
  {
    title: "E-Commerce Website",
    url: "https://next-ecommerce-frontend-theta.vercel.app/",
    description: "A polished storefront experience with product discovery and conversion-focused UI.",
    thumbnail: "/projects/ecommerce.png",
    palette: "from-sky_aqua via-turquoise_surf to-bright_teal_blue"
  },
  {
    title: "AI StyleMate",
    url: "https://ai-stylemate.vercel.app/",
    description: "An AI-assisted styling concept with a refined product workflow and modern interface.",
    thumbnail: "/projects/ai-stylemate.png",
    palette: "from-light_cyan via-sky_aqua to-blue_green"
  },
  {
    title: "Andhra Pickle House",
    url: "https://andhra-pickle-house-web.vercel.app/",
    description: "A warm business website for regional food products, tuned for clarity and trust.",
    thumbnail: "/projects/andhra-pickle-house.png",
    palette: "from-frosted_blue via-turquoise_surf to-french_blue"
  },
  {
    title: "Luxury Watch Landing Page",
    url: "https://luxurywatchlandingpage-fawn.vercel.app/",
    description: "A premium product landing page with focused visuals and elevated interaction details.",
    thumbnail: "/projects/luxury-watch.png",
    palette: "from-sky_aqua via-bright_teal_blue to-deep_twilight"
  }
];

export const qualifications = [
  {
    title: "Frontend Developer Focus",
    subtitle: "Portfolio and product UI projects",
    year: "2025 - Present",
    icon: Rocket
  },
  {
    title: "Web Development Practice",
    subtitle: "Responsive websites, landing pages, and component systems",
    year: "2024 - 2025",
    icon: Palette
  },
  {
    title: "Academic Foundation",
    subtitle: "Computer science fundamentals and continuous learning",
    year: "Education",
    icon: GraduationCap
  },
  {
    title: "Professional Growth",
    subtitle: "Performance, accessibility, SEO, and deployment workflows",
    year: "Ongoing",
    icon: Sparkles
  }
];

export const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "LinkedIn", value: "linkedin.com/in/k-vasanth-kumar-4908112bb", href: profile.linkedIn, icon: Link2 },
  { label: "Resume", value: "Download Resume", href: "/Vasanth_Resume.pdf", icon: Link2 }
];
