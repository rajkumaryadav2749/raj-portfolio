import { PortfolioData } from '@/types/portfolio';

export const portfolioData: PortfolioData = {
  name: 'Raj Kumar Yadav',
  brandMark: 'raj.dev',
  role: 'Full Stack Developer',
  location: 'India',
  availability: 'Available for new opportunities',
  headline: 'Building fast, reliable web apps from interface to API.',
  subheadline:
    'I design and engineer modern full-stack applications with Next.js, TypeScript, Tailwind CSS, and Node.js—focused on clean architecture, smooth interactions, and maintainability.',
  about: [
    'I enjoy turning complex product ideas into clean, responsive interfaces backed by well-structured REST APIs. Every project starts with clear boundaries, strict typing, and attention to real-world performance.',
    'This portfolio runs on a decoupled Next.js frontend and Express.js TypeScript backend, ready to scale with projects, blog posts, contact workflows, and analytics as it grows.',
  ],
  highlights: [
    { label: 'Frontend Stack', value: 'Next.js · React · TS' },
    { label: 'Backend Stack', value: 'Node.js · Express · REST' },
    { label: 'UI & Motion', value: 'Tailwind · Framer Motion' },
    { label: 'Architecture', value: 'Modular & Type-Safe' },
  ],
  skills: [
    {
      category: 'Frontend',
      description: 'Accessible, responsive interfaces with fluid motion.',
      items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    },
    {
      category: 'Backend',
      description: 'Structured REST services built for reliability.',
      items: ['Node.js', 'Express.js', 'TypeScript', 'REST APIs', 'Middleware', 'Error Handling'],
    },
    {
      category: 'Workflow & Tooling',
      description: 'Modern developer experience and clean repositories.',
      items: ['Git & GitHub', 'ESLint', 'Environment Config', 'Modular Architecture', 'API Design'],
    },
  ],
  projects: [
    {
      title: 'Personal Portfolio Platform',
      description:
        'A decoupled full-stack portfolio built with Next.js App Router, Tailwind CSS, Framer Motion, and an Express TypeScript REST API featuring live health monitoring.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express.js'],
      repoUrl: 'https://github.com/rajkumaryadav2749/raj-portfolio',
      featured: true,
    },
    {
      title: 'REST API Starter Architecture',
      description:
        'Clean layered backend skeleton with controllers, services, routes, centralized error handling, request logging, Helmet security headers, and CORS configuration.',
      tags: ['Node.js', 'Express.js', 'TypeScript', 'REST'],
      repoUrl: 'https://github.com/rajkumaryadav2749',
    },
    {
      title: 'Interactive UI Component Library',
      description:
        'Placeholder for your next featured project. Add your live demos, case studies, and GitHub repositories directly inside src/data/portfolio.ts.',
      tags: ['React', 'Framer Motion', 'Lucide', 'Design System'],
      repoUrl: 'https://github.com/rajkumaryadav2749',
    },
  ],
  email: 'hello@example.com',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/rajkumaryadav2749',
      handle: '@rajkumaryadav2749',
      icon: 'github',
    },
    {
      label: 'Email',
      href: 'mailto:hello@example.com',
      handle: 'hello@example.com',
      icon: 'mail',
    },
  ],
};
