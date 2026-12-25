/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DefenseShowcase } from './components/DefenseShowcase';
import { DisclosureDrawer } from './components/DisclosureDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { ThreatIntelSection } from './components/ThreatIntelSection';
import type { ServiceDomain, ServiceItem } from './data/services';

export default function App() {
  const [serviceFilter, setServiceFilter] = useState<'all' | ServiceDomain>('all');
  const [disclosureOpen, setDisclosureOpen] = useState(false);
  const [transferredScope, setTransferredScope] = useState<{
    track: string;
    summary: string;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleSelectServiceDomain = useCallback(
    (domain: ServiceDomain) => {
      setServiceFilter(domain);
      scrollToSection('services');
    },
    [scrollToSection]
  );

  const handleInquireService = useCallback(
    (service: ServiceItem) => {
      setTransferredScope({
        track: service.domain === 'ai' ? 'AI Security & Engineering' : 'Cybersecurity',
        summary: `Service: ${service.title}\nTypical timeline: ${service.typicalDuration}`,
      });
      showToast(`Added ${service.shortTitle} to contact form`);
      scrollToSection('contact');
    },
    [scrollToSection, showToast]
  );

  const handleDiscussTrack = useCallback(
    (payload: { track: string; summary: string }) => {
      setTransferredScope(payload);
      showToast('Added focus area to contact form');
      scrollToSection('contact');
    },
    [scrollToSection, showToast]
  );

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: 'var(--vg-canvas)',
        color: 'var(--vg-ink)',
      }}
    >
      <Header
        onNavigate={scrollToSection}
        onOpenDisclosure={() => setDisclosureOpen(true)}
      />

      <main>
        <Hero
          onStartScope={() => scrollToSection('architecture')}
          onExploreIntel={() => scrollToSection('intel')}
          onSelectServiceDomain={handleSelectServiceDomain}
        />

        <ServicesSection
          activeFilter={serviceFilter}
          onFilterChange={setServiceFilter}
          onInquireService={handleInquireService}
        />

        <DefenseShowcase onDiscussTrack={handleDiscussTrack} />

        <ThreatIntelSection onNotify={showToast} />

        <TeamSection onNotify={showToast} />

        <ContactSection
          transferredScope={transferredScope}
          onClearTransferredScope={() => setTransferredScope(null)}
          onNotify={showToast}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenDisclosure={() => setDisclosureOpen(true)}
      />

      <DisclosureDrawer
        open={disclosureOpen}
        onClose={() => setDisclosureOpen(false)}
        onNotify={showToast}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-md px-4 py-2.5 text-xs font-medium shadow-lg"
          style={{
            backgroundColor: '#1A1E25',
            border: '1px solid rgba(226, 232, 240, 0.18)',
            color: '#F5F7FA',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
