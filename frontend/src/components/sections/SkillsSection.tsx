import { Layers, Server, Wrench } from 'lucide-react';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

const CATEGORY_ICONS = [Layers, Server, Wrench];

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-zinc-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Skills"
            title="Core technologies"
            description="A focused toolkit for shipping maintainable, full-stack TypeScript web applications."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.skills.map((group, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
            return (
              <FadeIn
                key={group.category}
                delay={index * 0.08}
                className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-zinc-100">{group.category}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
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
