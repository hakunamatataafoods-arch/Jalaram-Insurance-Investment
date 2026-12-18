import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AuditFormSection } from './components/AuditFormSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection, type AuditServiceGoal } from './components/ServicesSection';
import { SipCalculator } from './components/SipCalculator';
import { TrustStrip } from './components/TrustStrip';

export default function App() {
  const [selectedGoal, setSelectedGoal] = useState<AuditServiceGoal>('Start Mutual Fund SIP');

  const scrollToAuditForm = (goal?: AuditServiceGoal) => {
    if (goal) {
      setSelectedGoal(goal);
    }
    const el = document.getElementById('audit-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#18181B] flex flex-col">
      <Navbar onBookReview={() => scrollToAuditForm()} />

      <main className="flex-1">
        <HeroSection onBookReview={() => scrollToAuditForm('Review Existing Policies')} />
        <TrustStrip />
        <ServicesSection onSelectService={(goal) => scrollToAuditForm(goal)} />
        <SipCalculator onRequestRoadmap={() => scrollToAuditForm('Start Mutual Fund SIP')} />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
        <AuditFormSection selectedGoal={selectedGoal} />
      </main>

      <Footer />
      <MobileStickyBar onBookReview={() => scrollToAuditForm()} />
    </div>
  );
}
