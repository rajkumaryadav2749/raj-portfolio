import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-zinc-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="Starter highlights you can customize directly inside src/data/portfolio.ts."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.projects.map((project, index) => (
            <FadeIn
              key={project.title}
              delay={index * 0.08}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-900/70"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-sky-400">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  {project.featured ? (
                    <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                      Featured
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-5 text-lg font-semibold text-zinc-100">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.description}</p>
              </div>

              <div className="mt-6">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400 ring-1 ring-inset ring-zinc-800"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-4 border-t border-zinc-800/80 pt-4 text-xs font-medium">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-sky-400"
                    >
                      Source
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-sky-400"
                    >
                      Live demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
