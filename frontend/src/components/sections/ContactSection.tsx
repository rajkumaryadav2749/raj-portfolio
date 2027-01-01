import { ArrowUpRight, Globe, Mail } from 'lucide-react';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-zinc-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-zinc-950 p-8 sm:p-12">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something together"
            description="Open to full-stack roles, freelance collaborations, and interesting technical conversations."
          />

          <div className="flex flex-wrap gap-4">
            {portfolioData.socials.map((social) => {
              const Icon = social.icon === 'mail' ? Mail : Globe;
              const isExternal = social.href.startsWith('http');
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-sky-500/50 hover:bg-zinc-800"
                >
                  <Icon className="h-4 w-4 text-sky-400" />
                  <span>{social.label}</span>
                  <span className="font-mono text-xs text-zinc-500">{social.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
