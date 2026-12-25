/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DefenseShowcase } from './components/DefenseShowcase';
import { DisclosureDrawer } from './components/DisclosureDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { ThreatIntelSection } from './components/ThreatIntelSection';
import type { VulgoneTheme } from './components/ThemeToggle';
import type { ServiceDomain, ServiceItem } from './data/services';

const THEME_STORAGE_KEY = 'vulgone_theme_v1';

function getInitialTheme(): VulgoneTheme {
  if (typeof window === 'undefined') return 'stone';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'stone') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'stone';
}

export default function App() {
  const [theme, setTheme] = useState<VulgoneTheme>(getInitialTheme);
  const [serviceFilter, setServiceFilter] = useState<'all' | ServiceDomain>('all');
  const [disclosureOpen, setDisclosureOpen] = useState(false);
  const [transferredScope, setTransferredScope] = useState<{
    track: string;
    summary: string;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const handleThemeChange = useCallback(
    (nextTheme: VulgoneTheme) => {
      setTheme(nextTheme);
      showToast(
        nextTheme === 'stone' ? 'Switched to warm stone theme' : 'Switched to light theme'
      );
    },
    [showToast]
  );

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
      className="min-h-screen transition-colors duration-200"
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
          theme={theme}
          onThemeChange={handleThemeChange}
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

        <ThreatIntelSection theme={theme} onNotify={showToast} />

        <TeamSection onNotify={showToast} />

        <ContactSection
          transferredScope={transferredScope}
          onClearTransferredScope={() => setTransferredScope(null)}
          onNotify={showToast}
        />
      </main>

      <Footer
        theme={theme}
        onThemeChange={handleThemeChange}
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
            backgroundColor: 'var(--vg-band)',
            border: '1px solid var(--vg-band-border)',
            color: 'var(--vg-band-ink)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
