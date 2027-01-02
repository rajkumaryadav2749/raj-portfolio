'use client';

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '@/data/portfolio';

const AVATARS = [
  {
    src: '/images/hero-avatar-1.jpg',
    alt: `${portfolioData.name} stylized 3D portrait looking down`,
  },
  {
    src: '/images/hero-avatar-2.jpg',
    alt: `${portfolioData.name} stylized 3D portrait smiling`,
  },
  {
    src: '/images/hero-avatar-3.jpg',
    alt: `${portfolioData.name} stylized 3D portrait looking left`,
  },
] as const;

function MarqueePhrase() {
  const { prefix, accent, suffix } = portfolioData.marquee;
  return (
    <span className="inline-flex shrink-0 items-baseline gap-4 pr-14 sm:gap-6 sm:pr-20">
      <span className="text-zinc-950">{prefix}</span>
      <span className="italic text-[#6370f1]">{accent}</span>
      <span className="text-zinc-950">{suffix}</span>
      <span aria-hidden="true" className="text-[#6370f1]/75">
        •
      </span>
    </span>
  );
}

export function PortfolioStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePose, setActivePose] = useState<0 | 1 | 2>(0);

  // Pre-decode all 3 portrait frames into GPU memory on mount so frame swaps are instant
  useEffect(() => {
    AVATARS.forEach(({ src }) => {
      const img = new window.Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {
          // Ignore decode errors on unmount
        });
      }
    });
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Slow, buttery damped spring driving continuous 3D head motion (never lags or jumps)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 42,
    damping: 22,
    mass: 0.9,
    restDelta: 0.0005,
  });

  // Discrete pose switch with hysteresis — prevents creepy double-eyes / ghosting overlap
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setActivePose((current) => {
      if (latest < 0.24) return 0;
      if (latest >= 0.26 && latest < 0.62) return 1;
      if (latest >= 0.64) return 2;
      return current;
    });
  });

  // Smooth continuous 3D tilt, scale & lift that matches each pose naturally
  const avatarRotateX = useTransform(smoothProgress, [0, 0.25, 0.62, 1], [3, 0, -0.5, 0]);
  const avatarRotateY = useTransform(smoothProgress, [0, 0.25, 0.55, 0.8, 1], [0, 2, 1.5, -2.5, -2]);
  const avatarScale = useTransform(smoothProgress, [0, 0.3, 0.65, 1], [1.0, 1.035, 1.04, 1.02]);
  const avatarY = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '-1%', '-2%']);

  // Gentle scroll-linked horizontal drift layered onto the slow continuous CSS marquee
  const marqueeDrift = useTransform(smoothProgress, [0, 0.42], ['0%', '-12%']);
  const heroFade = useTransform(smoothProgress, [0, 0.16, 0.32], [1, 1, 0]);

  return (
    <div ref={containerRef} className="relative w-full bg-[#f6f5f3]">
      {/* Sticky full-viewport 3D portrait backdrop */}
      <div className="pointer-events-none sticky top-0 z-10 h-[100svh] w-full overflow-hidden bg-[#f6f5f3] [perspective:1200px]">
        <motion.div
          style={{
            rotateX: avatarRotateX,
            rotateY: avatarRotateY,
            scale: avatarScale,
            y: avatarY,
          }}
          className="relative flex h-full w-full items-end justify-center will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d]"
        >
          <div className="relative h-[78svh] w-[145%] shrink-0 max-w-none sm:h-[86svh] sm:w-[118%] md:h-[92svh] md:w-full md:max-w-[1600px]">
            {AVATARS.map((avatar, index) => (
              <Image
                key={avatar.src}
                src={avatar.src}
                alt={avatar.alt}
                fill
                sizes="(max-width: 640px) 150vw, (max-width: 1024px) 120vw, 1600px"
                priority={index === 0}
                loading="eager"
                decoding={index === 0 ? 'sync' : 'async'}
                style={{
                  opacity: activePose === index ? 1 : 0,
                  visibility: activePose === index ? 'visible' : 'hidden',
                }}
                className="object-cover object-top [backface-visibility:hidden] [transform:translateZ(0)]"
              />
            ))}
          </div>
        </motion.div>

        {/* Lightweight static edge-feather overlays so portrait melts seamlessly into #f6f5f3 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60rem_38rem_at_8%_58%,rgba(254,243,214,0.42),transparent_65%),radial-gradient(46rem_34rem_at_88%_22%,rgba(224,228,255,0.3),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#f6f5f3] via-[#f6f5f3]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f6f5f3] via-[#f6f5f3]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f6f5f3] to-transparent lg:w-40"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#f6f5f3] to-transparent lg:w-40"
        />
      </div>

      {/* Scrollable foreground editorial stages overlaid on the sticky portrait */}
      <div className="relative z-20 -mt-[100svh]">
        {/* Stage 1 — Hero with slow smooth horizontal scrolling marquee text */}
        <section
          id="home"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-20 sm:pb-12 sm:pt-24 lg:pb-14"
        >
          <div className="h-2 sm:h-6" />

          {/* Horizontal Scrolling Headline Band */}
          <motion.div
            style={{ x: marqueeDrift, opacity: heroFade }}
            className="w-full overflow-hidden py-3 select-none will-change-transform [backface-visibility:hidden]"
          >
            <h1 className="sr-only">
              {portfolioData.marquee.prefix} {portfolioData.marquee.accent}{' '}
              {portfolioData.marquee.suffix}
            </h1>
            <div
              aria-hidden="true"
              className="animate-marquee-slow text-[clamp(2.2rem,7vw,6.2rem)] font-black uppercase leading-none tracking-[-0.03em]"
            >
              <MarqueePhrase />
              <MarqueePhrase />
              <MarqueePhrase />
              <MarqueePhrase />
            </div>
          </motion.div>

          {/* Lower-left Editorial Intro & Scroll Cue */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 sm:gap-10 sm:px-8 lg:px-12">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[290px] rounded-2xl bg-[#f6f5f3]/75 p-3 text-xs leading-relaxed text-zinc-700 backdrop-blur-[2px] sm:max-w-[330px] sm:bg-transparent sm:p-0 sm:text-[15px] sm:text-zinc-600 sm:backdrop-blur-none"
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
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex items-center gap-2.5 pl-2 sm:pl-[14%] lg:pl-[18%]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#6370f1]/55 ring-4 ring-[#6370f1]/15" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 sm:text-[11px]">
                ...scroll to explore
              </span>
            </motion.div>
          </div>
        </section>

        {/* Stage 2 — About / Key Skills Split Showcase */}
        <section
          id="skills-stage"
          className="relative flex min-h-[100svh] flex-col justify-end py-16 sm:min-h-[110svh] sm:justify-between sm:py-24 lg:min-h-[120vh] lg:py-32"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 rounded-3xl bg-[#f6f5f3]/78 px-5 py-7 backdrop-blur-[3px] sm:gap-12 sm:rounded-none sm:bg-transparent sm:px-8 sm:py-0 sm:pt-16 sm:backdrop-blur-none md:grid-cols-12 md:items-start lg:px-12 lg:pt-28">
            {/* Left stacked skills */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:text-[11px]">
                About Me / Key Skills
              </p>
              <div className="mt-3 space-y-0.5 text-[clamp(1.7rem,4.1vw,3.65rem)] font-black uppercase leading-[1.04] tracking-[-0.03em] text-zinc-950 sm:mt-4 sm:space-y-1">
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
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5 md:mt-20 md:text-right lg:mt-28"
            >
              <div className="space-y-0.5 text-[clamp(1.7rem,4.1vw,3.65rem)] font-black uppercase leading-[1.04] tracking-[-0.03em] text-zinc-950 sm:space-y-1">
                {portfolioData.skillsHeadlineRight.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 sm:mt-5 sm:text-[11px]">
                {portfolioData.skillsCaption}
              </p>
              <div className="mt-5 sm:mt-6 md:flex md:justify-end">
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-900/25 bg-white/85 px-5 py-2.5 text-xs font-semibold text-zinc-950 backdrop-blur-sm transition-all hover:border-zinc-950 hover:bg-white"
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
          className="relative flex min-h-[95svh] items-end py-16 sm:min-h-[100svh] sm:items-center sm:py-24 lg:min-h-[110vh] lg:py-32"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 rounded-3xl bg-[#f6f5f3]/80 px-5 py-7 backdrop-blur-[3px] sm:gap-12 sm:rounded-none sm:bg-transparent sm:px-8 sm:py-0 sm:backdrop-blur-none md:grid-cols-12 md:items-center lg:px-12">
            {/* Left headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:text-[11px]">
                Portfolio / Projects
              </p>
              <h2 className="mt-3 space-y-0.5 text-[clamp(2rem,4.5vw,4.1rem)] font-black uppercase leading-[1.03] tracking-[-0.03em] text-zinc-950 sm:mt-4 sm:space-y-1">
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
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-4 md:text-right"
            >
              <p className="text-sm leading-relaxed text-zinc-700 sm:text-[15px] sm:text-zinc-600">
                {portfolioData.projectsIntro}
              </p>
              <div className="mt-6 sm:mt-7 md:flex md:justify-end">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-900/25 bg-white/85 px-5 py-2.5 text-xs font-semibold text-zinc-950 backdrop-blur-sm transition-all hover:border-zinc-950 hover:bg-white"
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
