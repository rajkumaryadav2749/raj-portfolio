'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const isProjectsRoute = pathname.startsWith('/projects');
  const isSkillsRoute = pathname.startsWith('/skills');
  const isResumeRoute = pathname.startsWith('/resume');
  const isHireRoute = pathname.startsWith('/hire');
  const [scrollActiveId, setScrollActiveId] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const activeId = isProjectsRoute
    ? 'projects'
    : isSkillsRoute
      ? 'skills'
      : isResumeRoute
        ? 'resume'
        : isHireRoute
          ? 'contact'
          : scrollActiveId;

  useEffect(() => {
    if (isProjectsRoute || isSkillsRoute || isResumeRoute || isHireRoute) {
      return;
    }

    const sectionIds = [
      'home',
      'skills-stage',
      'skills',
      'projects-stage',
      'projects',
      'resume',
      'contact',
    ];
    const mapToNav = (id: string) => {
      if (id === 'skills-stage' || id === 'skills') return 'skills';
      if (id === 'projects-stage' || id === 'projects') return 'projects';
      if (id === 'resume') return 'resume';
      if (id === 'contact') return 'contact';
      return 'home';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setScrollActiveId(mapToNav(visible[0].target.id));
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isProjectsRoute, isSkillsRoute, isResumeRoute, isHireRoute]);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8 lg:pt-5">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-3"
      >
        {/* Left Wordmark */}
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap text-sm font-extrabold tracking-tight text-zinc-950 transition-opacity hover:opacity-75 sm:text-base"
        >
          <span>{portfolioData.brandFirst}</span>
          <span className="font-normal text-zinc-800">{portfolioData.brandLast}</span>
          <span className="text-zinc-950">*</span>
        </Link>

        {/* Center Floating Frosted Pill Nav */}
        <div className="hidden items-center gap-0.5 rounded-full border border-zinc-900/8 bg-white/80 p-1.5 shadow-[0_8px_30px_rgba(15,15,20,0.06)] backdrop-blur-xl md:flex lg:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setScrollActiveId(item.id)}
                className={cn(
                  'relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors lg:px-5 lg:text-[13px]',
                  isActive ? 'text-[#5b68f1]' : 'text-zinc-700 hover:text-zinc-950'
                )}
              >
                {isActive ? (
                  <>
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#6370f1]/12"
                    />
                    <motion.span
                      layoutId="active-nav-glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-4 -top-1.5 h-[3px] rounded-full bg-[#6370f1] shadow-[0_2px_10px_rgba(99,112,241,0.75)]"
                    />
                  </>
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Primary CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/hire"
            className="hidden whitespace-nowrap rounded-full bg-zinc-950 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_8px_20px_rgba(0,0,0,0.14)] transition-all hover:scale-[1.02] hover:bg-zinc-800 md:inline-flex lg:px-5 lg:py-2.5"
          >
            Contact Me
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-900/10 bg-white/80 text-zinc-900 backdrop-blur-md transition-colors hover:bg-white md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-sm rounded-3xl border border-zinc-900/10 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setScrollActiveId(item.id);
                      setMenuOpen(false);
                    }}
                    className={cn(
                      'block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors',
                      activeId === item.id
                        ? 'bg-[#6370f1]/12 text-[#5b68f1]'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/hire"
              onClick={() => setMenuOpen(false)}
              className="mt-2 block w-full rounded-full bg-zinc-950 px-5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.08em] text-white"
            >
              Contact Me
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
