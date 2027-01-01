import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ContactSection } from '@/components/sections/ContactSection';
import { PortfolioStory } from '@/components/sections/PortfolioStory';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { FloatingStatusButton } from '@/components/ui/FloatingStatusButton';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PortfolioStory />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingStatusButton />
    </>
  );
}
