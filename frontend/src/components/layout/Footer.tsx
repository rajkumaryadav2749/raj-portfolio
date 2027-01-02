import { ArrowRight, ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ApiStatusBadge } from '@/components/ui/ApiStatusBadge';
import { portfolioData } from '@/data/portfolio';

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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

export function Footer() {
  return (
    <div className="no-print relative z-20">
      {/* Peeking 3D portrait + Book a Call CTA strip */}
      <div className="studio-backdrop relative h-44 overflow-hidden sm:h-56 lg:h-64">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
          <div className="relative h-[300px] w-[360px] translate-y-[44%] sm:h-[440px] sm:w-[540px] sm:translate-y-[42%] lg:h-[500px] lg:w-[620px] lg:translate-y-[40%]">
            <Image
              src="/images/hero-avatar-2.jpg"
              alt={`${portfolioData.name} peeking portrait`}
              fill
              sizes="(max-width: 640px) 360px, (max-width: 1024px) 540px, 620px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_62%_75%_at_50%_40%,transparent_54%,#f6f5f3_96%)]"
            />
          </div>
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-6xl items-start justify-center px-5 pt-6 sm:items-center sm:justify-end sm:px-8 sm:pt-0 lg:px-10">
          <Link
            href="/hire"
            className="inline-flex items-center gap-2 rounded-xl bg-[#6370f1] px-5 py-3 text-xs font-semibold text-white shadow-[0_10px_28px_rgba(99,112,241,0.38)] transition-all hover:-translate-y-0.5 hover:bg-[#5360e6] hover:shadow-[0_14px_34px_rgba(99,112,241,0.45)] sm:px-6 sm:py-3.5 sm:text-sm"
          >
            Book a Call
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* 4-Column Crisp White Studio Footer */}
      <footer className="border-t border-zinc-900/8 bg-white pb-10 pt-14 sm:pt-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Identity & Socials */}
            <div className="sm:col-span-2 lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="relative h-9 w-9 overflow-hidden rounded-full border border-zinc-200 bg-[#f6f5f3]">
                  <Image
                    src="/images/hero-avatar-2.jpg"
                    alt={portfolioData.name}
                    fill
                    sizes="36px"
                    className="scale-150 object-cover object-[50%_28%]"
                  />
                </span>
                <span className="text-base font-extrabold tracking-tight text-zinc-950">
                  {portfolioData.name}
                </span>
              </Link>

              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-zinc-500">
                {portfolioData.name} is a {portfolioData.role} building production web apps,
                scalable REST APIs, and modern interactive experiences.
              </p>

              <div className="mt-6 flex items-center gap-2.5">
                <a
                  href={portfolioData.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6370f1] hover:text-[#5b68f1]"
                >
                  <GitHubIcon />
                </a>
                <a
                  href={portfolioData.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6370f1] hover:text-[#5b68f1]"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`}
                  aria-label="Phone"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6370f1] hover:text-[#5b68f1]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div className="lg:col-span-2 lg:pl-2">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-zinc-950">
                Navigation
              </h3>
              <ul className="mt-5 space-y-3 text-[13px] text-zinc-500">
                <li>
                  <Link href="/" className="transition-colors hover:text-zinc-950">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="transition-colors hover:text-zinc-950">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/skills" className="transition-colors hover:text-zinc-950">
                    Skills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resume"
                    className="font-semibold text-zinc-900 transition-colors hover:text-[#5b68f1]"
                  >
                    Resume (CV)
                  </Link>
                </li>
                <li>
                  <Link href="/hire" className="transition-colors hover:text-zinc-950">
                    Hire Me
                  </Link>
                </li>
                <li className="pt-1">
                  <Link
                    href="/hire"
                    className="inline-flex items-center gap-1 font-semibold text-[#5b68f1] transition-colors hover:text-[#4955dc]"
                  >
                    Book a Meeting
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Resume & Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-zinc-950">
                Resume &amp; Contact
              </h3>
              <ul className="mt-5 space-y-3 text-[13px] text-zinc-600">
                <li>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950"
                  >
                    Download Resume (PDF)
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950"
                  >
                    Project Architecture
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${portfolioData.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950"
                  >
                    <Mail className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{portfolioData.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950"
                  >
                    <Phone className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{portfolioData.phone}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Status */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-zinc-950">
                Status
              </h3>

              <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 shadow-[0_2px_10px_rgba(15,15,20,0.03)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]" />
                <span>{portfolioData.statusLabel}</span>
              </div>

              <div className="mt-5 space-y-2 text-[12px] text-zinc-500">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{portfolioData.locationLabel}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Time Zone: {portfolioData.timezone}</span>
                </p>
              </div>

              <div className="mt-4">
                <ApiStatusBadge />
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-7 text-[12px] text-zinc-400 sm:flex-row sm:items-center">
            <p>
              &copy; {portfolioData.copyrightYear} {portfolioData.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/" className="transition-colors hover:text-zinc-700">
                Privacy Policy
              </Link>
              <Link href="/" className="transition-colors hover:text-zinc-700">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
