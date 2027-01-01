import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

export function ProjectsSection() {
  const featured = portfolioData.projects.slice(0, 2);

  return (
    <section
      id="projects"
      className="relative z-20 border-t border-zinc-900/10 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <FadeIn>
            <SectionHeading
              eyebrow="Portfolio / Selected Work"
              title="Featured Projects"
              description="Explore shipped storefronts, AI workspaces, and full-stack platforms."
            />
          </FadeIn>

          <Link
            href="/projects"
            className="mb-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#6370f1] px-5 py-3 text-xs font-bold text-white shadow-[0_10px_24px_rgba(99,112,241,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#5360e6]"
          >
            View All Projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {featured.map((project, index) => (
            <FadeIn
              key={project.title}
              delay={index * 0.08}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-zinc-900/8 bg-[#f6f5f3]/60 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_42px_rgba(99,112,241,0.09)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
                <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-zinc-950/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md">
                    {project.categoryLabel}
                  </span>
                  <span className="rounded-full bg-[#6370f1] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                    {project.metricBadge}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-zinc-950 transition-colors group-hover:text-[#5b68f1]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-900/10 pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-zinc-600"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5b68f1] transition-colors hover:text-[#4955dc]"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
