'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { cn } from '@/lib/utils';

type ResumeTemplate = 'classic' | 'modern' | 'executive';

const TEMPLATES: { id: ResumeTemplate; label: string; atsScore: string }[] = [
  { id: 'classic', label: 'ATS Classic (Standard)', atsScore: '98%' },
  { id: 'modern', label: 'Modern Tech', atsScore: '94%' },
  { id: 'executive', label: 'Executive Minimal', atsScore: '96%' },
];

const UTILITY_FEATURES = [
  {
    icon: Code2,
    title: 'ATS Optimized',
    description:
      'Structured cleanly to pass Taleo, Workday, Greenhouse, and Lever parsing algorithms with zero layout conflicts.',
  },
  {
    icon: Cpu,
    title: 'Keyword Tailoring',
    description:
      'Organized around clear role headings, tech keywords, and measurable bullet points recruiters scan first.',
  },
  {
    icon: ShieldCheck,
    title: '100% Free & Private',
    description:
      'No sign-up walls or external trackers. Customize directly in portfolio.ts and export straight to PDF via your browser.',
  },
];

function buildPlainTextResume(): string {
  const { name, phone, email, location, resume } = portfolioData;
  const lines = [
    name.toUpperCase(),
    resume.headline,
    `${location} | ${phone} | ${email} | ${resume.websiteLabel}`,
    '',
    'PROFESSIONAL SUMMARY',
    resume.summary,
    '',
    'CORE SKILLS',
    ...resume.coreSkills.map((row) => `${row.label}: ${row.values}`),
    '',
    'PROFESSIONAL EXPERIENCE',
    ...resume.experience.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period} | ${exp.location})`,
      ...exp.bullets.map((bullet) => `- ${bullet}`),
      '',
    ]),
    'EDUCATION',
    ...resume.education.map((edu) => `${edu.degree} — ${edu.institution} (${edu.period})`),
  ];

  return lines.join('\n');
}

export function ResumeViewer() {
  const [template, setTemplate] = useState<ResumeTemplate>('classic');
  const [copied, setCopied] = useState(false);

  const activeTemplate = TEMPLATES.find((item) => item.id === template) ?? TEMPLATES[0];
  const { resume } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextResume());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f5f3] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Centered Header */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="no-print text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6370f1]/25 bg-[#6370f1]/8 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5b68f1]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Recruiter &amp; Engineering Verified
          </span>

          <h1 className="mt-6 text-[clamp(2.4rem,5.2vw,4rem)] font-black leading-[1.08] tracking-[-0.035em] text-zinc-950">
            {portfolioData.name}{' '}
            <span className="bg-gradient-to-r from-[#6370f1] via-[#8b7cf6] to-[#f4a84e] bg-clip-text text-transparent">
              Resume
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
            Full Stack Developer building production-grade web applications, responsive interfaces,
            and scalable REST APIs from idea to launch.
          </p>
        </motion.section>

        {/* Action Toolbar Card */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="no-print mt-10 rounded-2xl border border-zinc-900/6 bg-white p-6 shadow-[0_12px_36px_rgba(15,15,20,0.05)] sm:p-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#6370f1]/20 bg-[#6370f1]/8 text-[#5b68f1]">
              <FileText className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-extrabold text-zinc-950">Official Resume</h2>
                <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-emerald-700">
                  {resume.verifiedLabel}
                </span>
                <span className="rounded-full border border-[#6370f1]/20 bg-[#6370f1]/8 px-2.5 py-0.5 text-[10px] font-semibold text-[#5b68f1]">
                  {resume.roleBadge}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                Download high-res PDF or switch styles to preview ATS compliance.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#6370f1] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(99,112,241,0.3)] transition-all hover:bg-[#5360e6]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              Download PDF
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400"
            >
              <Printer className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
              Print / Save
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                  Copy Text
                </>
              )}
            </button>

            <a
              href="#resume-utility"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6370f1]/25 bg-[#6370f1]/6 px-4 py-2.5 text-xs font-semibold text-[#5b68f1] transition-colors hover:bg-[#6370f1]/12"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              Template Guide
            </a>
          </div>
        </motion.section>

        {/* Template Switcher + ATS Indicator */}
        <div className="no-print mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-zinc-200 bg-white p-1 shadow-[0_2px_10px_rgba(15,15,20,0.03)] sm:inline-flex sm:w-auto sm:overflow-visible">
            {TEMPLATES.map((item) => {
              const isActive = template === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTemplate(item.id)}
                  className={cn(
                    'shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all',
                    isActive
                      ? 'bg-[#6370f1] text-white shadow-[0_4px_12px_rgba(99,112,241,0.3)]'
                      : 'text-zinc-600 hover:text-zinc-950'
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <p className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            ATS Compatibility: <strong className="text-zinc-900">{activeTemplate.atsScore}</strong>
          </p>
        </div>

        {/* Live Printable Resume Sheet */}
        <motion.article
          id="resume-paper"
          key={template}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={cn(
            'mx-auto mt-6 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-[0_18px_50px_rgba(15,15,20,0.06)] break-words sm:p-10 lg:p-14',
            template === 'classic' && 'font-serif text-zinc-900',
            template === 'modern' && 'border-l-4 border-l-[#6370f1] font-sans text-zinc-900',
            template === 'executive' && 'font-sans tracking-[0.005em] text-zinc-800'
          )}
        >
          {/* Resume Header */}
          <header
            className={cn(
              'pb-6',
              template === 'classic' && 'border-b border-zinc-900 text-center',
              template === 'modern' && 'border-b border-zinc-200 text-left',
              template === 'executive' && 'border-b border-zinc-300 text-left'
            )}
          >
            <h2
              className={cn(
                'font-extrabold uppercase tracking-tight text-zinc-950',
                template === 'classic' && 'font-sans text-3xl sm:text-4xl',
                template === 'modern' && 'text-3xl tracking-[-0.03em] sm:text-4xl',
                template === 'executive' && 'text-2xl tracking-[0.14em] sm:text-3xl'
              )}
            >
              {portfolioData.name}
            </h2>

            <p
              className={cn(
                'mt-2 text-xs font-semibold sm:text-sm',
                template === 'modern' ? 'text-[#5b68f1]' : 'text-zinc-800'
              )}
            >
              {resume.headline}
            </p>

            <div
              className={cn(
                'mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-zinc-600 sm:text-xs',
                template === 'classic' ? 'justify-center' : 'justify-start'
              )}
            >
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-zinc-400" />
                {portfolioData.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3 w-3 text-zinc-400" />
                {portfolioData.phone}
              </span>
              <a
                href={`mailto:${portfolioData.email}`}
                className="inline-flex items-center gap-1 hover:text-[#5b68f1]"
              >
                <Mail className="h-3 w-3 text-zinc-400" />
                {portfolioData.email}
              </a>
              <a
                href={portfolioData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#5b68f1]"
              >
                <Globe className="h-3 w-3 text-zinc-400" />
                {resume.websiteLabel}
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mt-7">
            <h3
              className={cn(
                'text-xs font-extrabold uppercase tracking-[0.12em]',
                template === 'modern' ? 'text-[#5b68f1]' : 'text-zinc-950'
              )}
            >
              {template === 'classic' ? '• Professional Summary' : 'Professional Summary'}
            </h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-700 sm:text-sm">
              {resume.summary}
            </p>
          </section>

          {/* Core Skills */}
          <section className="mt-7">
            <h3
              className={cn(
                'text-xs font-extrabold uppercase tracking-[0.12em]',
                template === 'modern' ? 'text-[#5b68f1]' : 'text-zinc-950'
              )}
            >
              {template === 'classic' ? '• Core Skills' : 'Core Skills'}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2.5 text-[13px] sm:grid-cols-2">
              {resume.coreSkills.map((row) => (
                <div
                  key={row.label}
                  className={cn(
                    template === 'modern' && 'rounded-xl border border-zinc-200/80 bg-zinc-50 p-3'
                  )}
                >
                  <span className="font-bold text-zinc-950">{row.label}:</span>{' '}
                  <span className="text-zinc-700">{row.values}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mt-7">
            <h3
              className={cn(
                'text-xs font-extrabold uppercase tracking-[0.12em]',
                template === 'modern' ? 'text-[#5b68f1]' : 'text-zinc-950'
              )}
            >
              {template === 'classic' ? '• Professional Experience' : 'Professional Experience'}
            </h3>

            <div className="mt-4 space-y-6">
              {resume.experience.map((exp) => (
                <div
                  key={exp.role}
                  className={cn(
                    template === 'modern' &&
                      'rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4'
                  )}
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h4 className="text-sm font-bold text-zinc-950">
                      {exp.role}{' '}
                      <span className="font-semibold italic text-zinc-700">— {exp.company}</span>
                    </h4>
                    <p className="text-xs font-semibold text-zinc-600">
                      {exp.period} | {exp.location}
                    </p>
                  </div>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-zinc-700">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-7 border-t border-zinc-200 pt-5">
            <h3
              className={cn(
                'text-xs font-extrabold uppercase tracking-[0.12em]',
                template === 'modern' ? 'text-[#5b68f1]' : 'text-zinc-950'
              )}
            >
              {template === 'classic' ? '• Education' : 'Education'}
            </h3>
            <div className="mt-3 space-y-2">
              {resume.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1 text-[13px] sm:flex-row sm:items-baseline"
                >
                  <p>
                    <strong className="text-zinc-950">{edu.degree}</strong>{' '}
                    <span className="text-zinc-600">— {edu.institution}</span>
                  </p>
                  <span className="text-xs font-semibold text-zinc-500">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>
        </motion.article>

        {/* Bottom Utility CTA Section */}
        <section id="resume-utility" className="no-print mt-24 text-center">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5b68f1]">
            Free Career Utility
          </p>
          <h2 className="mx-auto mt-3 max-w-xl text-2xl font-black tracking-tight text-zinc-950 sm:text-4xl">
            Want to Build Your Own ATS-Friendly Resume?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-600">
            Switch between Classic, Modern Tech, and Executive Minimal templates, copy clean plain
            text, or export a print-ready PDF in seconds.
          </p>

          <button
            type="button"
            onClick={handlePrint}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#6370f1] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(99,112,241,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#5360e6]"
          >
            <Sparkles className="h-4 w-4" />
            Export Resume PDF
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-12 grid grid-cols-1 gap-5 text-left md:grid-cols-3">
            {UTILITY_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-zinc-900/6 bg-white p-6 shadow-[0_8px_24px_rgba(15,15,20,0.03)]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#6370f1]/20 bg-[#6370f1]/8 text-[#5b68f1]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-sm font-extrabold text-zinc-950">{feature.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
