import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioData } from '@/data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-zinc-800/60 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="About"
            title="Engineering clean software end to end"
            description={`${portfolioData.role} based in ${portfolioData.location}.`}
          />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          <FadeIn delay={0.08} className="space-y-4 text-base leading-relaxed text-zinc-400 md:col-span-2">
            {portfolioData.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </FadeIn>

          <FadeIn
            delay={0.14}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              Architecture
            </h3>
            <ul className="mt-4 space-y-2.5 font-mono text-xs text-zinc-300">
              <li className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                <span className="text-zinc-500">frontend/</span>
                <span>Next.js App Router</span>
              </li>
              <li className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                <span className="text-zinc-500">backend/</span>
                <span>Express REST API</span>
              </li>
              <li className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                <span className="text-zinc-500">typing/</span>
                <span>Strict TypeScript</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-zinc-500">health/</span>
                <span>GET /api/health</span>
              </li>
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
