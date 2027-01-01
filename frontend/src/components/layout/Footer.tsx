import { portfolioData } from '@/data/portfolio';
import { ApiStatusBadge } from '@/components/ui/ApiStatusBadge';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-sm font-medium text-zinc-200">{portfolioData.brandMark}</p>
          <p className="mt-1 text-xs text-zinc-500">
            Built with Next.js, TypeScript, Tailwind CSS &amp; Express.js.
          </p>
        </div>
        <ApiStatusBadge />
      </div>
    </footer>
  );
}
