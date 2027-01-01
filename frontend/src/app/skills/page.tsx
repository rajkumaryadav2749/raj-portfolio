import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { SkillsCatalog } from '@/components/skills/SkillsCatalog';
import { FloatingStatusButton } from '@/components/ui/FloatingStatusButton';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `Skills — ${portfolioData.name}`,
  description:
    'Technical expertise and verified proficiency across Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, and modern DevOps tooling.',
};

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SkillsCatalog />
      </main>
      <Footer />
      <FloatingStatusButton />
    </>
  );
}
