'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { portfolioData } from '@/data/portfolio';

function MarqueePhrase() {
  const { prefix, accent, suffix } = portfolioData.marquee;
  return (
    <span className="inline-flex shrink-0 items-baseline gap-4 pr-14 sm:gap-6 sm:pr-20">
      <span className="text-zinc-950">{prefix}</span>
      <span className="italic text-[#6370f1]">{accent}</span>
      <span className="text-zinc-950">{suffix}</span>
      <span aria-hidden="true" className="text-[#6370f1]/70">
        •
      </span>
    </span>
  );
}

export function PortfolioStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth crossfades across the 3 generated 3D character poses
  const avatar1Opacity = useTransform(scrollYProgress, [0, 0.22, 0.36], [1, 1, 0]);
  const avatar2Opacity = useTransform(scrollYProgress, [0.22, 0.36, 0.62, 0.76], [0, 1, 1, 0]);
  const avatar3Opacity = useTransform(scrollYProgress, [0.62, 0.76, 1], [0, 1, 1]);

  // Subtle depth motion on portrait stack
  const avatarScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.06, 1.03]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ['0%', '-2%']);

  // Extra horizontal scroll-linked drift layered with continuous CSS marquee
  const marqueeDrift = useTransform(scrollYProgress, [0, 0.4], ['0%', '-16%']);
  const heroFade = useTransform(scrollYProgress, [0, 0.22], [1, 0.15]);

  return (
    <div ref={containerRef} className="studio-backdrop relative w-full">
      {/* Sticky full-viewport 3D portrait backdrop */}
      <div className="pointer-events-none sticky top-0 z-10 h-screen w-full overflow-hidden">
        <motion.div
          style={{ scale: avatarScale, y: avatarY }}
          className="relative flex h-full w-full items-end justify-center"
        >
          <div className="relative h-[94vh] w-full max-w-[1600px]">
            <motion.img
              src="/images/hero-avatar-1.jpg"
              alt={`${portfolioData.name} stylized 3D portrait looking down`}
              style={{ opacity: avatar1Opacity }}
              className="absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply brightness-[1.03] contrast-[1.02] [mask-image:radial-gradient(ellipse_62%_82%_at_50%_54%,black_62%,transparent_100%)]"
            />
            <motion.img
              src="/images/hero-avatar-2.jpg"
              alt={`${portfolioData.name} stylized 3D portrait smiling`}
              style={{ opacity: avatar2Opacity }}
              className="absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply brightness-[1.03] contrast-[1.02] [mask-image:radial-gradient(ellipse_62%_82%_at_50%_54%,black_62%,transparent_100%)]"
            />
            <motion.img
              src="/images/hero-avatar-3.jpg"
              alt={`${portfolioData.name} stylized 3D portrait looking left`}
              style={{ opacity: avatar3Opacity }}
              className="absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply brightness-[1.03] contrast-[1.02] [mask-image:radial-gradient(ellipse_62%_82%_at_50%_54%,black_62%,transparent_100%)]"
            />
          </div>
        </motion.div>

        {/* Soft bottom vignette so sticky layer transitions smoothly */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f6f5f3]/70 to-transparent"
        />
      </div>

      {/* Scrollable foreground editorial stages overlaid on the sticky portrait */}
      <div className="relative z-20 -mt-[100vh]">
        {/* Stage 1 — Hero with horizontal scrolling marquee text */}
        <section
          id="home"
          className="relative flex h-screen min-h-[680px] flex-col justify-between overflow-hidden pb-10 pt-24 sm:pb-14"
        >
          <div className="h-8" />

          {/* Horizontal Scrolling Headline Band */}
          <motion.div
            style={{ x: marqueeDrift, opacity: heroFade }}
            className="w-full overflow-hidden py-3 select-none"
          >
            <h1 className="sr-only">
              {portfolioData.marquee.prefix} {portfolioData.marquee.accent}{' '}
              {portfolioData.marquee.suffix}
            </h1>
            <div
              aria-hidden="true"
              className="animate-marquee text-[clamp(2.85rem,6.8vw,6.2rem)] font-black uppercase leading-none tracking-[-0.03em]"
            >
              <MarqueePhrase />
              <MarqueePhrase />
              <MarqueePhrase />
              <MarqueePhrase />
            </div>
          </motion.div>

          {/* Lower-left Editorial Intro & Scroll Cue */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 sm:px-12">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xs text-sm leading-relaxed text-zinc-600 sm:max-w-[330px] sm:text-[15px]"
            >
              {portfolioData.heroSummaryLead}{' '}
              <strong className="font-semibold text-zinc-950">
                {portfolioData.heroSummaryHighlight}
              </strong>
              . {portfolioData.heroSummaryRest}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex items-center gap-2.5 sm:pl-[18%]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#6370f1]/55 ring-4 ring-[#6370f1]/15" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                ...scroll to explore
              </span>
            </motion.div>
          </div>
        </section>

        {/* Stage 2 — About / Key Skills Split Showcase */}
        <section
          id="skills-stage"
          className="relative flex min-h-[110vh] flex-col justify-between py-24 sm:py-32"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 pt-16 sm:px-12 md:grid-cols-12 md:items-start md:pt-28">
            {/* Left stacked skills */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                About Me / Key Skills
              </p>
              <div className="mt-4 space-y-1 text-[clamp(2rem,4.1vw,3.65rem)] font-black uppercase leading-[1.03] tracking-[-0.03em] text-zinc-950">
                {portfolioData.skillsHeadlineLeft.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </motion.div>

            {/* Spacer for central 3D portrait */}
            <div className="hidden md:col-span-2 md:block" />

            {/* Right staggered mindset lines + button */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5 md:mt-28 md:text-right"
            >
              <div className="space-y-1 text-[clamp(2rem,4.1vw,3.65rem)] font-black uppercase leading-[1.03] tracking-[-0.03em] text-zinc-950">
                {portfolioData.skillsHeadlineRight.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                {portfolioData.skillsCaption}
              </p>
              <div className="mt-6 md:flex md:justify-end">
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-900/25 bg-white/75 px-5 py-2.5 text-xs font-semibold text-zinc-950 backdrop-blur-sm transition-all hover:border-zinc-950 hover:bg-white"
                >
                  View My Skills
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stage 3 — Portfolio / Projects Intro Split */}
        <section
          id="projects-stage"
          className="relative flex min-h-screen items-center py-24 sm:py-32"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 sm:px-12 md:grid-cols-12 md:items-center">
            {/* Left headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Portfolio / Projects
              </p>
              <h2 className="mt-4 space-y-1 text-[clamp(2.3rem,4.5vw,4.1rem)] font-black uppercase leading-[1.02] tracking-[-0.03em] text-zinc-950">
                {portfolioData.projectsHeadline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </motion.div>

            {/* Spacer for central 3D portrait */}
            <div className="hidden md:col-span-3 md:block" />

            {/* Right description + button */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-4 md:text-right"
            >
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                {portfolioData.projectsIntro}
              </p>
              <div className="mt-7 md:flex md:justify-end">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-900/25 bg-white/75 px-5 py-2.5 text-xs font-semibold text-zinc-950 backdrop-blur-sm transition-all hover:border-zinc-950 hover:bg-white"
                >
                  View Architecture
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
