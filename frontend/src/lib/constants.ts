import { NavItem } from '@/types/portfolio';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:5000/api';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'skills', label: 'Skills', href: '/skills' },
  { id: 'resume', label: 'Resume', href: '/resume' },
  { id: 'contact', label: 'Hire Me', href: '/hire' },
];

export const API_TIMEOUT_MS = 5000;
