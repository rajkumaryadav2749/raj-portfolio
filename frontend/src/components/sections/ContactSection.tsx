import { ArrowUpRight, FileText, Globe, Mail } from 'lucide-react';
import Link from 'next/link';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-20 border-t border-zinc-900/10 bg-[#f6f5f3] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <FadeIn
          className="rounded-[2rem] border border-zinc-900/10 bg-white p-8 shadow-[0_14px_45px_rgba(15,15,20,0.05)] sm:p-14"
        >
          <div id="resume" className="scroll-mt-28">
            <SectionHeading
              eyebrow="Hire Me / Contact"
              title="Let’s build something bold"
              description="Open to full-stack roles, freelance collaborations, and creative web engineering projects."
            />
          </div>

          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <div className="flex flex-wrap gap-3">
              {portfolioData.socials.map((social) => {
                const Icon = social.icon === 'mail' ? Mail : Globe;
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2.5 rounded-full border border-zinc-900/15 bg-[#f6f5f3] px-5 py-3 text-sm font-semibold text-zinc-900 transition-all hover:border-[#6370f1] hover:bg-[#6370f1]/8 hover:text-[#4c58e6]"
                  >
                    <Icon className="h-4 w-4 text-[#5b68f1]" />
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </a>
                );
              })}

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                <FileText className="h-4 w-4" />
                View Resume
              </Link>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-zinc-900/10 bg-[#f6f5f3]/80 p-5">
              {portfolioData.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-zinc-900">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
