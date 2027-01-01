import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ProjectsCatalog } from '@/components/projects/ProjectsCatalog';
import { FloatingStatusButton } from '@/components/ui/FloatingStatusButton';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `Projects — ${portfolioData.name}`,
  description:
    'A curated catalog of shipped systems, storefronts, AI-powered platforms, and scalable full-stack web applications.',
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ProjectsCatalog />
      </main>
      <Footer />
      <FloatingStatusButton />
    </>
  );
}
