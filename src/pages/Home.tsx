import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import StatsStrip from '@/components/home/StatsStrip';
import ServiceCards from '@/components/home/ServiceCards';
import ServicesGrid from '@/components/home/ServicesGrid';
import ProcessSteps from '@/components/home/ProcessSteps';
import WarrantySection from '@/components/home/WarrantySection';
import AboutSection from '@/components/home/AboutSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import Testimonials from '@/components/home/Testimonials';
import { PartnerLogos, FinalCTA } from '@/components/home/CTASections';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';

export default function Home() {
  useRevealOnScroll();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <StatsStrip />
        <ServiceCards />
        <ServicesGrid />
        <ProcessSteps />
        <WarrantySection />
        <AboutSection />
        <ProjectsSection />
        <PartnerLogos />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
