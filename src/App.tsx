import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ArchitectsSection } from './components/ArchitectsSection';
import { Footer, WhatsAppCTA } from './components/WhatsAppCTA';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F4F1EA]">
        <Navbar />
        <main>
          <HeroShowcase />
          <PortfolioGallery />
          <ArchitectsSection />
          <WhatsAppCTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
