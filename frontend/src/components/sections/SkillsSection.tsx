import { ArrowUpRight, Layers, Server, Wrench } from 'lucide-react';
import Link from 'next/link';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

const CATEGORY_ICONS = [Layers, Server, Wrench];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-20 border-t border-zinc-900/10 bg-[#f6f5f3] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <FadeIn>
            <SectionHeading
              eyebrow="Skills / Stack"
              title="Core Capabilities"
              description="A focused full-stack toolkit built for crisp interfaces, reliable REST APIs, and clean maintainability."
            />
          </FadeIn>

          <Link
            href="/skills"
            className="mb-10 inline-flex shrink-0 items-center gap-2 rounded-full border border-zinc-900/15 bg-white px-5 py-3 text-xs font-bold text-zinc-900 transition-all hover:-translate-y-0.5 hover:border-[#6370f1] hover:text-[#5b68f1]"
          >
            Explore Skill Index
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.skills.map((group, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
            return (
              <FadeIn
                key={group.category}
                delay={index * 0.08}
                className="flex flex-col rounded-3xl border border-zinc-900/10 bg-white/80 p-7 shadow-[0_8px_30px_rgba(15,15,20,0.04)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#6370f1]/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6370f1]/10 text-[#5b68f1]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-950">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{group.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-zinc-900/10 bg-[#f6f5f3] px-3 py-1 font-mono text-xs text-zinc-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
