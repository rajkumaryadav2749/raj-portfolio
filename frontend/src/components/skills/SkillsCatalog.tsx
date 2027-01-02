'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { SkillAccent, SkillLevel } from '@/types/portfolio';

const ACCENT_STYLES: Record<
  SkillAccent,
  { border: string; bar: string; text: string; watermark: string; iconBg: string }
> = {
  ink: {
    border: 'border-l-zinc-950',
    bar: 'bg-zinc-950',
    text: 'text-zinc-950',
    watermark: 'text-zinc-950/[0.06]',
    iconBg: 'bg-zinc-100 text-zinc-950',
  },
  blue: {
    border: 'border-l-blue-500',
    bar: 'bg-blue-500',
    text: 'text-blue-600',
    watermark: 'text-blue-500/[0.08]',
    iconBg: 'bg-blue-50 text-blue-600',
  },
  cyan: {
    border: 'border-l-cyan-500',
    bar: 'bg-cyan-500',
    text: 'text-cyan-600',
    watermark: 'text-cyan-500/[0.08]',
    iconBg: 'bg-cyan-50 text-cyan-600',
  },
  indigo: {
    border: 'border-l-[#6370f1]',
    bar: 'bg-[#6370f1]',
    text: 'text-[#5b68f1]',
    watermark: 'text-[#6370f1]/[0.08]',
    iconBg: 'bg-[#6370f1]/10 text-[#5b68f1]',
  },
  violet: {
    border: 'border-l-violet-500',
    bar: 'bg-violet-500',
    text: 'text-violet-600',
    watermark: 'text-violet-500/[0.08]',
    iconBg: 'bg-violet-50 text-violet-600',
  },
  emerald: {
    border: 'border-l-emerald-500',
    bar: 'bg-emerald-500',
    text: 'text-emerald-600',
    watermark: 'text-emerald-500/[0.08]',
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  amber: {
    border: 'border-l-amber-500',
    bar: 'bg-amber-500',
    text: 'text-amber-600',
    watermark: 'text-amber-500/[0.09]',
    iconBg: 'bg-amber-50 text-amber-600',
  },
};

const LEVEL_PILL: Record<SkillLevel, string> = {
  EXPERT: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700',
  PRODUCTION: 'border-[#6370f1]/25 bg-[#6370f1]/10 text-[#5b68f1]',
  INTERMEDIATE: 'border-amber-500/25 bg-amber-500/10 text-amber-700',
};

function TickerRow() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
      {portfolioData.skillTicker.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-medium text-zinc-600 sm:text-[13px]"
        >
          <span className="h-1 w-1 rounded-full bg-[#6370f1]" />
          {item}
        </span>
      ))}
    </div>
  );
}

export function SkillsCatalog() {
  return (
    <div className="min-h-screen bg-[#f6f5f3] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Hero Card with Subtle Grid, Watermark 12+ & Floating Right Stat Cards */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.5rem] border border-zinc-900/6 bg-gradient-to-br from-white via-[#f7f7ff] to-[#f4f3ff] p-6 shadow-[0_14px_45px_rgba(99,112,241,0.06)] sm:rounded-[2rem] sm:p-10 lg:p-14"
        >
          {/* Architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(99,112,241,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,112,241,0.06)_1px,transparent_1px)] [background-size:44px_44px]"
          />

          {/* Corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-5 h-7 w-7 border-l border-t border-[#6370f1]/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b border-r border-[#6370f1]/25"
          />

          {/* Watermark 12+ */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[13%] top-1/2 hidden -translate-y-1/2 select-none text-[18rem] font-black leading-none tracking-tighter text-[#6370f1]/[0.06] lg:block"
          >
            12+
          </span>

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6370f1]/25 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5b68f1] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6370f1]" />
                Technical Expertise
              </span>

              <h1 className="mt-7 text-[clamp(2.6rem,5.4vw,4.5rem)] font-black leading-[1.01] tracking-[-0.035em] text-zinc-950">
                <span className="block">Stack &amp;</span>
                <span className="block text-[#5b68f1]">Proficiency</span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                Honest, verified competency indexes across primary frontend frameworks, backend
                REST architectures, and modern deployment tooling.
              </p>
            </div>

            {/* Right vertical stack of 3 floating stat cards */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:flex lg:flex-col lg:items-end">
              {portfolioData.skillStats.map((stat) => (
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

        {/* Horizontal Scrolling Tech Ticker */}
        <section
          aria-label="Technologies ticker"
          className="mt-10 overflow-hidden rounded-xl border border-zinc-900/6 bg-white/85 py-3.5 shadow-[0_4px_18px_rgba(15,15,20,0.03)]"
        >
          <div className="animate-marquee">
            <TickerRow />
            <TickerRow />
          </div>
        </section>

        {/* Skill Index Label */}
        <div className="mt-14 flex items-center gap-3">
          <span className="h-[1.5px] w-7 bg-[#6370f1]/50" />
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5b68f1]">
            Skill Index
          </p>
        </div>

        {/* Asymmetric 4-Column Bento Grid */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[152px]">
          {portfolioData.skillIndex.map((skill, index) => {
            const accent = ACCENT_STYLES[skill.accent];
            const spanClass =
              skill.span === 'tall'
                ? 'sm:row-span-2 min-h-[220px] lg:min-h-0'
                : skill.span === 'wide'
                  ? 'sm:col-span-2 min-h-[152px] lg:min-h-0'
                  : 'min-h-[152px] lg:min-h-0';

            return (
              <motion.article
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.035, 0.3) }}
                className={cn(
                  'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900/6 border-l-[3px] bg-white p-5 shadow-[0_8px_26px_rgba(15,15,20,0.04)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(99,112,241,0.1)]',
                  accent.border,
                  spanClass
                )}
              >
                {/* Giant watermark percentage */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute -right-1 bottom-4 select-none font-black leading-none tracking-tighter',
                    skill.span === 'tall' ? 'text-[7.5rem]' : 'text-[5.5rem]',
                    accent.watermark
                  )}
                >
                  {skill.percent}
                </span>

                {/* Top Row: Monogram & Level Pill */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 font-mono text-xs font-extrabold',
                      accent.iconBg
                    )}
                  >
                    {skill.monogram}
                  </span>
                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em]',
                      LEVEL_PILL[skill.level]
                    )}
                  >
                    {skill.level}
                  </span>
                </div>

                {/* Bottom Row: Name, Percentage, Animated Bar, Category */}
                <div className="relative z-10 mt-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-extrabold tracking-tight text-zinc-950 sm:text-lg">
                      {skill.name}
                    </h2>
                    <span className={cn('text-xl font-black tracking-tight', accent.text)}>
                      {skill.percent}
                      <span className="text-xs font-bold">%</span>
                    </span>
                  </div>

                  {/* Animated progress track */}
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-zinc-100">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.percent / 100 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className={cn('h-full w-full rounded-full', accent.bar)}
                    />
                  </div>

                  <p className="mt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    {skill.category}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </section>

        {/* Honest footnote */}
        <p className="mt-14 text-center text-xs text-zinc-500">
          Proficiency assessed based on real production usage, client deliverables, and shipped
          projects.
        </p>
      </div>
    </div>
  );
}
