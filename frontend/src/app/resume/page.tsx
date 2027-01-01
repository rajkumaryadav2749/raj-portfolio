import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ResumeViewer } from '@/components/resume/ResumeViewer';
import { FloatingStatusButton } from '@/components/ui/FloatingStatusButton';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `Resume — ${portfolioData.name}`,
  description:
    'Interactive ATS-ready resume with template switching, plain-text copy, and clean PDF export.',
};

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ResumeViewer />
      </main>
      <Footer />
      <FloatingStatusButton />
    </>
  );
}
