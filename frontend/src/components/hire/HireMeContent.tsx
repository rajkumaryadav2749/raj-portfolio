'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Cpu,
  FileText,
  Globe,
  Layers,
  Layout,
  Mail,
  MapPin,
  MessageCircle,
  Plane,
  Rocket,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const WHAT_I_BUILD = [
  { label: 'AI & Workflow Automation', icon: Zap, tone: 'bg-[#6370f1]/10 text-[#5b68f1]' },
  { label: 'Next.js SaaS Platforms', icon: Sparkles, tone: 'bg-amber-500/12 text-amber-600' },
  { label: 'E-Commerce Storefronts', icon: CheckCircle2, tone: 'bg-emerald-500/12 text-emerald-600' },
  { label: 'Cross-Platform Mobile Apps', icon: Smartphone, tone: 'bg-violet-500/12 text-violet-600' },
  { label: 'Custom Web Dashboards', icon: Layout, tone: 'bg-cyan-500/12 text-cyan-600' },
  { label: 'Custom REST API Integrations', icon: Shield, tone: 'bg-orange-500/12 text-orange-600' },
];

const WHY_ME = [
  {
    icon: Zap,
    title: 'Production-First Mindset',
    description:
      'Every line of code is structured for real-world scale, fast load times, strict TypeScript safety, and long-term maintainability.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Ownership',
    description:
      'From responsive UI craft to REST API architecture — I handle frontend, backend, integrations, and clean deployments end to end.',
  },
  {
    icon: Rocket,
    title: 'Rapid Delivery',
    description:
      'Iterating quickly without cutting corners. Clean reusable components and modular backend services let features ship smoothly.',
  },
  {
    icon: Target,
    title: 'Product-Minded Execution',
    description:
      'Focused on outcomes that matter to users and teams — clear UX flows, reliable APIs, and polished interactive details.',
  },
];

const ENGAGEMENT_MODELS = [
  {
    icon: Globe,
    title: 'Full Remote Operations',
    description:
      'Seamless async collaboration across time zones using Slack, Notion, Linear, and GitHub.',
    badge: 'MOST COMMON',
    border: 'border-l-[#6370f1]',
    iconTone: 'bg-[#6370f1]/10 text-[#5b68f1]',
  },
  {
    icon: Plane,
    title: 'Hybrid / On-Site',
    description:
      'Available for hybrid roles or sprint kickoffs and on-site collaborations when planned in advance.',
    border: 'border-l-emerald-500',
    iconTone: 'bg-emerald-500/12 text-emerald-600',
  },
  {
    icon: Briefcase,
    title: 'Freelance & Contract',
    description:
      'Project-based deliveries or dedicated monthly engagements with clear milestones and transparent timelines.',
    badge: 'AVAILABLE NOW',
    border: 'border-l-amber-500',
    iconTone: 'bg-amber-500/12 text-amber-600',
  },
  {
    icon: Users,
    title: 'Early-Stage Collaboration',
    description:
      'Open to partnering closely with founders building ambitious SaaS products, developer tools, or web platforms.',
    border: 'border-l-violet-500',
    iconTone: 'bg-violet-500/12 text-violet-600',
  },
];

const FOCUS_AREAS = [
  {
    title: 'Frontend Engineering',
    badge: 'NEXT.JS & REACT',
    badgeTone: 'bg-[#6370f1]/10 text-[#5b68f1]',
    description:
      'Responsive interfaces, editorial typography, Framer Motion choreography, and fast App Router web platforms.',
    linkLabel: 'Explore Projects',
    href: '/projects',
    icon: Cpu,
  },
  {
    title: 'Backend & API Systems',
    badge: 'NODE.JS & EXPRESS',
    badgeTone: 'bg-amber-500/14 text-amber-700',
    description:
      'Clean layered TypeScript REST APIs, centralized error handling, security headers, and scalable service architecture.',
    linkLabel: 'Explore Skill Index',
    href: '/skills',
    icon: Server,
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-[1.5px] w-7 bg-[#6370f1]/55" />
      <h2 className="text-xl font-black tracking-tight text-zinc-950 sm:text-2xl">{children}</h2>
    </div>
  );
}

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function HireMeContent() {
  const cleanPhone = portfolioData.phone.replace(/[^\d+]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone.replace(/\+/g, '')}`;

  return (
    <div className="min-h-screen bg-[#f6f5f3] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Warm Cream & Amber Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.5rem] border border-amber-500/15 bg-gradient-to-br from-[#fffdf8] via-[#fff9ee] to-[#fef4e1] p-6 shadow-[0_14px_45px_rgba(245,158,11,0.07)] sm:rounded-[2rem] sm:p-10 lg:p-14"
        >
          {/* Subtle grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(245,158,11,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.06)_1px,transparent_1px)] [background-size:44px_44px]"
          />

          {/* Corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-5 h-7 w-7 border-l border-t border-amber-500/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b border-r border-amber-500/35"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Copy & Buttons */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Open to Work · Available Now
              </span>

              <h1 className="mt-7 text-[clamp(2.6rem,5.2vw,4.3rem)] font-black leading-[1.01] tracking-[-0.035em] text-zinc-950">
                <span className="block">Let&apos;s Build</span>
                <span className="block text-amber-500">Something</span>
                <span className="block text-amber-500">Great.</span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                <strong className="font-semibold text-zinc-900">{portfolioData.name}</strong> —{' '}
                {portfolioData.role} building production-ready web platforms, clean REST APIs, and
                high-performance interactive experiences.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">
                <a
                  href={`mailto:${portfolioData.email}?subject=Let's%20Build%20Something%20Great`}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold text-white shadow-[0_10px_24px_rgba(245,158,11,0.32)] transition-all hover:bg-amber-600"
                >
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  Book a Free Call
                </a>

                <Link
                  href="/resume"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6370f1]/30 bg-white px-5 py-3 text-xs font-bold text-[#5b68f1] transition-colors hover:bg-[#6370f1]/6"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  View Resume
                </Link>

                <a
                  href={`mailto:${portfolioData.email}`}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-5 py-3 text-xs font-bold text-zinc-900 transition-colors hover:border-zinc-400"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                  Email Me
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-emerald-500/25 bg-white px-5 py-3 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-50"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Right 2x2 Contact Cards + Status Pill */}
            <div className="space-y-3 lg:col-span-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="rounded-2xl border border-zinc-900/6 bg-white/95 p-5 shadow-[0_8px_22px_rgba(15,15,20,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/40"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6370f1]/10 text-[#5b68f1]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Email
                  </p>
                  <p className="mt-1 truncate text-xs font-bold text-zinc-900">
                    {portfolioData.email}
                  </p>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-zinc-900/6 bg-white/95 p-5 shadow-[0_8px_22px_rgba(15,15,20,0.04)] transition-all hover:-translate-y-0.5 hover:border-emerald-500/40"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-xs font-bold text-zinc-900">{portfolioData.phone}</p>
                </a>

                <a
                  href={`mailto:${portfolioData.email}?subject=30-Minute%20Intro%20Call`}
                  className="rounded-2xl border border-zinc-900/6 bg-white/95 p-5 shadow-[0_8px_22px_rgba(15,15,20,0.04)] transition-all hover:-translate-y-0.5 hover:border-amber-500/40"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/12 text-amber-600">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Schedule
                  </p>
                  <p className="mt-1 text-xs font-bold text-zinc-900">Book a 30-min call</p>
                </a>

                <a
                  href={portfolioData.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-zinc-900/6 bg-white/95 p-5 shadow-[0_8px_22px_rgba(15,15,20,0.04)] transition-all hover:-translate-y-0.5 hover:border-blue-500/40"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/12 text-blue-600">
                    <LinkedInMark />
                  </div>
                  <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="mt-1 truncate text-xs font-bold text-zinc-900">Connect on LinkedIn</p>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-900/6 bg-white/95 px-5 py-3.5 text-xs shadow-[0_8px_22px_rgba(15,15,20,0.04)]">
                <span className="inline-flex items-center gap-2 font-semibold text-zinc-900">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]" />
                  {portfolioData.statusLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                  India · Global
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* What I Build */}
        <section className="mt-20">
          <SectionLabel>What I Build</SectionLabel>
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_I_BUILD.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 rounded-2xl border border-zinc-900/6 bg-white px-5 py-4 shadow-[0_6px_20px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/30"
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                      item.tone
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-zinc-900 sm:text-[13px]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Why Work With Me */}
        <section className="mt-20">
          <SectionLabel>Why Work With Me</SectionLabel>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WHY_ME.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-900/6 bg-white p-7 shadow-[0_8px_24px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/30"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6370f1]/10 text-[#5b68f1]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-zinc-950">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500 sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Engagement Models */}
        <section className="mt-20">
          <SectionLabel>Engagement Models</SectionLabel>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ENGAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <div
                  key={model.title}
                  className={cn(
                    'rounded-2xl border border-zinc-900/6 border-l-[3px] bg-white p-7 shadow-[0_8px_24px_rgba(15,15,20,0.03)]',
                    model.border
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-xl',
                        model.iconTone
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    {model.badge ? (
                      <span className="rounded-full border border-[#6370f1]/25 bg-[#6370f1]/8 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#5b68f1]">
                        {model.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-zinc-950">{model.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500 sm:text-[13px]">
                    {model.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Engineering & Focus Areas */}
        <section className="mt-20">
          <SectionLabel>Engineering &amp; Focus Areas</SectionLabel>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {FOCUS_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group rounded-2xl border border-zinc-900/6 bg-white p-7 shadow-[0_8px_24px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/35"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-extrabold text-zinc-950 group-hover:text-[#5b68f1]">
                      {area.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.1em]',
                          area.badgeTone
                        )}
                      >
                        {area.badge}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5b68f1]" />
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-500 sm:text-[13px]">
                    {area.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b68f1]">
                    <Icon className="h-3.5 w-3.5" />
                    {area.linkLabel}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Connect Directly */}
        <section className="mt-20">
          <SectionLabel>Connect Directly</SectionLabel>
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href={`mailto:${portfolioData.email}`}
              className="flex items-center gap-4 rounded-2xl border border-zinc-900/6 bg-white p-5 shadow-[0_6px_20px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6370f1]/10 text-[#5b68f1]">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  Email
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-zinc-900">
                  {portfolioData.email}
                </p>
              </div>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-zinc-900/6 bg-white p-5 shadow-[0_6px_20px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-emerald-500/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  WhatsApp
                </p>
                <p className="mt-0.5 text-xs font-bold text-zinc-900">{portfolioData.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${portfolioData.email}?subject=Schedule%20a%2030-min%20Call`}
              className="flex items-center gap-4 rounded-2xl border border-zinc-900/6 bg-white p-5 shadow-[0_6px_20px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6370f1]/10 text-[#5b68f1]">
                <Calendar className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  Schedule a Call
                </p>
                <p className="mt-0.5 text-xs font-bold text-zinc-900">Book 30-min Free Call</p>
              </div>
            </a>

            <a
              href={portfolioData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-zinc-900/6 bg-white p-5 shadow-[0_6px_20px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-blue-500/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-600">
                <LinkedInMark />
              </span>
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  LinkedIn
                </p>
                <p className="mt-0.5 text-xs font-bold text-[#5b68f1]">Connect on LinkedIn</p>
              </div>
            </a>

            <a
              href={portfolioData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-zinc-900/6 bg-white p-5 shadow-[0_6px_20px_rgba(15,15,20,0.03)] transition-all hover:-translate-y-0.5 hover:border-zinc-400"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                <GitHubMark />
              </span>
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  GitHub
                </p>
                <p className="mt-0.5 text-xs font-bold text-zinc-900">rajkumaryadav2749</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-zinc-900/6 bg-white p-5 shadow-[0_6px_20px_rgba(15,15,20,0.03)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  Location
                </p>
                <p className="mt-0.5 text-xs font-bold text-zinc-900">
                  India · {portfolioData.timezone}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Open to Remote · Global
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Periwinkle Gradient CTA Banner */}
        <section className="mt-16 overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-[#4e5bf0] via-[#6873f3] to-[#838df6] px-6 py-12 text-center text-white shadow-[0_20px_50px_rgba(99,112,241,0.28)] sm:mt-20 sm:rounded-[2rem] sm:px-14 sm:py-16">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-black leading-tight tracking-[-0.03em]">
            Ready to build something{' '}
            <span className="underline decoration-white/60 decoration-4 underline-offset-4">
              extraordinary?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/85">
            A 30-minute call is all it takes to align on your vision and explore whether we&apos;re
            a great fit.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${portfolioData.email}?subject=Project%20Inquiry`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-xs font-bold text-[#4e5bf0] shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book a Free Call
            </a>

            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-6 py-3 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              View My Work
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
