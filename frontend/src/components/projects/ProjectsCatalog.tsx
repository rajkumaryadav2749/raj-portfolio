'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { ProjectCategory } from '@/types/portfolio';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'ai-web', label: 'AI & Web Apps' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'branding', label: 'Corporate & Branding' },
];

const MOCK_CREATORS = [
  { name: 'Aarav Mehta', initials: 'AM', role: 'Tech · YouTube', followers: '806K', tone: 'bg-indigo-100 text-indigo-700' },
  { name: 'Neha Verma', initials: 'NV', role: 'Design · Reels', followers: '765K', tone: 'bg-rose-100 text-rose-700' },
  { name: 'Rohan Nair', initials: 'RN', role: 'SaaS · LinkedIn', followers: '723K', tone: 'bg-emerald-100 text-emerald-700' },
  { name: 'Priya Kapoor', initials: 'PK', role: 'Product · Blog', followers: '563K', tone: 'bg-amber-100 text-amber-700' },
];

function SaasMarketplacePreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#fbfbfe] via-white to-[#f4f5fc] p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 pt-7">
        <span className="rounded-full bg-[#6370f1]/10 px-2.5 py-1 text-[10px] font-semibold text-[#5b68f1]">
          YouTube
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-medium text-zinc-600">
          Newsletter
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-medium text-zinc-600">
          Content Writer
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-medium text-zinc-600">
          LinkedIn
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MOCK_CREATORS.map((creator) => (
          <div
            key={creator.name}
            className="flex flex-col items-center rounded-xl border border-zinc-200/80 bg-white p-3 text-center shadow-[0_4px_14px_rgba(15,15,20,0.04)]"
          >
            <div
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full text-xs font-extrabold',
                creator.tone
              )}
            >
              {creator.initials}
            </div>
            <p className="mt-2 truncate text-[11px] font-bold text-zinc-900">{creator.name}</p>
            <p className="text-[9px] text-zinc-400">{creator.role}</p>
            <div className="mt-2 flex w-full items-center justify-between border-t border-zinc-100 pt-1.5 text-[9px]">
              <span className="text-zinc-400">Reach</span>
              <span className="font-bold text-zinc-800">{creator.followers}</span>
            </div>
            <span className="mt-2 w-full rounded-md bg-zinc-900 py-1 text-[9px] font-semibold text-white">
              View Profile
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsCatalog() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeCategory);

  const heroStats = [
    { value: portfolioData.projectStats[0].value, label: portfolioData.projectStats[0].label },
    { value: portfolioData.projectStats[1].value, label: portfolioData.projectStats[1].label },
    { value: '$180k+', label: 'Revenue' },
  ];

  return (
    <div className="min-h-screen bg-[#f6f5f3] pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Hero Card with Subtle Grid, Watermark & Floating Right Stat Pills */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.5rem] border border-zinc-900/6 bg-gradient-to-br from-white via-[#f7f7ff] to-[#f4f3ff] p-6 shadow-[0_14px_45px_rgba(99,112,241,0.06)] sm:rounded-[2rem] sm:p-10 lg:p-14"
        >
          {/* Subtle architectural grid background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(99,112,241,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,112,241,0.06)_1px,transparent_1px)] [background-size:44px_44px]"
          />

          {/* Subtle top-left & bottom-right corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-5 h-7 w-7 border-l border-t border-[#6370f1]/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b border-r border-[#6370f1]/25"
          />

          {/* Giant watermark number */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] top-1/2 hidden -translate-y-1/2 select-none text-[18rem] font-black leading-none tracking-tighter text-[#6370f1]/[0.06] lg:block"
          >
            20+
          </span>

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6370f1]/25 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5b68f1] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6370f1]" />
                Portfolio / Works
              </span>

              <h1 className="mt-7 text-[clamp(2.6rem,5.4vw,4.5rem)] font-black leading-[1.01] tracking-[-0.035em] text-zinc-950">
                <span className="block">Shipped</span>
                <span className="block">Systems &amp;</span>
                <span className="block text-[#5b68f1]">Deployments</span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                A curated catalog of high-conversion storefronts, AI-powered platforms,
                cross-platform apps, and scalable web architectures.
              </p>
            </div>

            {/* Right vertical stack of 3 floating stat cards */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:flex lg:flex-col lg:items-end">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-900/6 bg-white/90 px-3 py-3 text-center shadow-[0_10px_28px_rgba(15,15,20,0.05)] backdrop-blur-sm sm:px-5 sm:py-3.5 lg:min-w-[156px] lg:text-right"
                >
                  <p className="text-lg font-black tracking-tight text-[#5b68f1] sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] font-medium uppercase tracking-[0.1em] text-zinc-500 sm:text-[10px] sm:tracking-[0.14em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 4-Column Summary Stats Strip */}
        <section className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {portfolioData.projectStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 * idx }}
              className="rounded-2xl border border-zinc-900/6 bg-white px-6 py-6 text-center shadow-[0_8px_24px_rgba(15,15,20,0.03)]"
            >
              <p className="text-2xl font-black tracking-tight text-[#5b68f1] sm:text-[28px]">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Category Filter Pills */}
        <section className="mt-10 flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 sm:mt-12 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:pb-0">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveCategory(option.id)}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-all',
                  isActive
                    ? 'border-[#6370f1] bg-[#6370f1] text-white shadow-[0_8px_22px_rgba(99,112,241,0.3)]'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-[#6370f1]/50 hover:text-[#5b68f1]'
                )}
              >
                {option.label}
              </button>
            );
          })}
        </section>

        {/* Asymmetric 2-Column Bento Cards Grid */}
        <motion.section layout className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const spanClass =
                activeCategory !== 'all'
                  ? 'lg:col-span-6'
                  : project.layoutSpan === 'wide'
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';

              return (
                <motion.article
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'group flex flex-col overflow-hidden rounded-[1.75rem] border border-zinc-900/8 bg-white shadow-[0_10px_34px_rgba(15,15,20,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(99,112,241,0.1)]',
                    spanClass
                  )}
                >
                  {/* Top Visual Preview Area */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes={
                          project.layoutSpan === 'wide'
                            ? '(max-width: 1024px) 100vw, 58vw'
                            : '(max-width: 1024px) 100vw, 42vw'
                        }
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <SaasMarketplacePreview />
                    )}

                    {/* Badges overlay */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-1.5 sm:inset-x-4 sm:top-4 sm:gap-2">
                      <span className="rounded-full bg-zinc-950/75 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.08em]">
                        {project.categoryLabel}
                      </span>
                      <span className="rounded-full bg-[#6370f1] px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-white shadow-[0_6px_18px_rgba(99,112,241,0.35)] sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.08em]">
                        {project.metricBadge}
                      </span>
                    </div>
                  </div>

                  {/* Card Details Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 transition-colors group-hover:text-[#5b68f1] sm:text-2xl">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">
                        {project.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-zinc-600"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dual Action Buttons */}
                    <div className="mt-7 grid grid-cols-1 gap-2.5 pt-1 min-[400px]:grid-cols-2 sm:gap-3">
                      <a
                        href={project.liveUrl ?? project.repoUrl ?? '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#6370f1] px-4 py-3 text-xs font-bold text-white shadow-[0_8px_20px_rgba(99,112,241,0.28)] transition-all hover:bg-[#5360e6]"
                      >
                        Launch Project
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <Link
                        href="/hire"
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs font-bold text-zinc-800 transition-colors hover:border-[#6370f1]/50 hover:text-[#5b68f1]"
                      >
                        Build Similar
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.section>
      </div>
    </div>
  );
}
