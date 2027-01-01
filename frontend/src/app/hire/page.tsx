import type { Metadata } from 'next';
import { HireMeContent } from '@/components/hire/HireMeContent';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { FloatingStatusButton } from '@/components/ui/FloatingStatusButton';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `Hire Me — ${portfolioData.name}`,
  description:
    'Available for full-stack roles, freelance collaborations, and custom Next.js & Node.js projects.',
};

export default function HirePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HireMeContent />
      </main>
      <Footer />
      <FloatingStatusButton />
    </>
  );
}
