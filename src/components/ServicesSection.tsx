import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { SERVICES, type ServiceDomain, type ServiceItem } from '../data/services';
import { Reveal } from './Reveal';
import { LayeredShieldMotion, NeuralTopologyMotion } from './SecurityMotion';

interface ServicesSectionProps {
  activeFilter: 'all' | ServiceDomain;
  onFilterChange: (filter: 'all' | ServiceDomain) => void;
  onInquireService: (service: ServiceItem) => void;
}

const FILTER_TABS: Array<{ id: 'all' | ServiceDomain; label: string }> = [
  { id: 'all', label: 'All Capabilities (12)' },
  { id: 'cybersecurity', label: 'Cybersecurity (6)' },
  { id: 'ai', label: 'AI & Data (6)' },
];

export function ServicesSection({
  activeFilter,
  onFilterChange,
  onInquireService,
}: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    if (selectedService) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.domain === activeFilter);

  return (
    <section
      id="services"
      className="py-20 sm:py-24 lg:py-28 border-t"
      style={{
        backgroundColor: 'var(--vg-surface-alt)',
        borderColor: 'var(--vg-hairline)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--vg-accent)' }}>
                Capabilities
              </p>
              <h2
                className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] sm:text-[2.4rem] leading-[1.14]"
                style={{ color: 'var(--vg-ink)', textWrap: 'balance' }}
              >
                Cybersecurity at the core, engineered for modern AI stacks.
              </h2>
              <p
                className="mt-3 text-[15px] leading-relaxed"
                style={{ color: 'var(--vg-ink-muted)' }}
              >
                Every assessment is led by researchers manually testing real attack paths—from
                production APIs and mobile binaries to retrieval-augmented generation pipelines and
                computer vision models.
              </p>
            </div>

            {/* Interactive filter segmented control */}
            <div
              role="tablist"
              aria-label="Filter capabilities"
              className="inline-flex w-fit items-center gap-1 rounded-lg p-1"
              style={{
                backgroundColor: 'var(--vg-surface-muted)',
                border: '1px solid var(--vg-hairline)',
              }}
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onFilterChange(tab.id)}
                    className="rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--vg-band)' : 'transparent',
                      color: isActive ? 'var(--vg-band-ink)' : 'var(--vg-ink-muted)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const isFeatured = Boolean(service.featured && activeFilter === 'all');
            return (
              <Reveal
                key={service.id}
                className={isFeatured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'}
              >
                <article
                  onClick={() => setSelectedService(service)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedService(service);
                    }
                  }}
                  className={`surface-card group flex h-full flex-col justify-between overflow-hidden rounded-lg hover:-translate-y-0.5 cursor-pointer ${
                    isFeatured ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-7 ${
                      isFeatured ? 'lg:col-span-7' : 'h-full'
                    }`}
                  >
                    <div>
                      <div
                        className="flex items-center justify-between gap-3 text-xs"
                        style={{ color: 'var(--vg-ink-muted)' }}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono tabular-nums" style={{ color: 'var(--vg-accent)' }}>
                            {service.index}.
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{service.domainLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.typicalDuration}</span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--vg-accent)]" />
                      </div>

                      <h3
                        className="mt-4 font-display text-xl font-semibold tracking-[-0.015em] transition-colors group-hover:text-[var(--vg-accent)]"
                        style={{ color: 'var(--vg-ink)' }}
                      >
                        {service.title}
                      </h3>

                      <p
                        className="mt-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--vg-ink-muted)' }}
                      >
                        {service.summary}
                      </p>
                    </div>

                    <div
                      className="mt-6 pt-4 border-t text-xs"
                      style={{
                        borderColor: 'var(--vg-hairline)',
                        color: 'var(--vg-ink-soft)',
                      }}
                    >
                      {service.standards.join('  ·  ')}
                    </div>
                  </div>

                  {isFeatured && (
                    <div
                      className="relative min-h-[210px] lg:col-span-5 lg:min-h-full border-t lg:border-t-0 lg:border-l overflow-hidden"
                      style={{ borderColor: 'var(--vg-hairline)' }}
                    >
                      {service.domain === 'cybersecurity' ? (
                        <LayeredShieldMotion />
                      ) : (
                        <NeuralTopologyMotion />
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Service Detail Slide-Over Drawer */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex justify-end backdrop-blur-[2px] animate-fade"
          style={{ backgroundColor: 'var(--vg-scrim)' }}
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
        >
          <div
            className="animate-drawer clean-scroll flex h-full w-full max-w-xl flex-col shadow-2xl overflow-y-auto"
            style={{ backgroundColor: 'var(--vg-surface)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="sticky top-0 z-10 flex items-center justify-between border-b backdrop-blur-sm px-6 py-4"
              style={{
                borderColor: 'var(--vg-hairline)',
                backgroundColor: 'var(--vg-surface)',
              }}
            >
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                <span className="font-mono tabular-nums" style={{ color: 'var(--vg-accent)' }}>
                  {selectedService.index}.
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedService.domainLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedService.typicalDuration}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close capability details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-[var(--vg-surface-muted)] cursor-pointer"
                style={{
                  border: '1px solid var(--vg-hairline)',
                  color: 'var(--vg-ink)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-7 sm:px-8">
              <h3
                id="service-drawer-title"
                className="font-editorial text-2xl font-medium tracking-tight sm:text-[30px]"
                style={{ color: 'var(--vg-ink)' }}
              >
                {selectedService.title}
              </h3>

              <p
                className="mt-4 text-[15px] leading-[1.72]"
                style={{ color: 'var(--vg-ink-muted)' }}
              >
                {selectedService.description}
              </p>

              <div className="mt-6 border-t pt-6" style={{ borderColor: 'var(--vg-hairline)' }}>
                <h4 className="text-xs font-semibold" style={{ color: 'var(--vg-ink)' }}>
                  Reference Frameworks
                </h4>
                <p className="mt-2 text-sm" style={{ color: 'var(--vg-ink-muted)' }}>
                  {selectedService.standards.join('  ·  ')}
                </p>
              </div>

              <div className="mt-6 border-t pt-6" style={{ borderColor: 'var(--vg-hairline)' }}>
                <h4 className="text-xs font-semibold" style={{ color: 'var(--vg-ink)' }}>
                  How We Test &amp; Build
                </h4>
                <ol className="mt-4 space-y-3">
                  {selectedService.methodology.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-3 text-sm leading-relaxed"
                      style={{ color: 'var(--vg-ink-muted)' }}
                    >
                      <span
                        className="font-mono text-xs tabular-nums mt-0.5 shrink-0"
                        style={{ color: 'var(--vg-accent)' }}
                      >
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 border-t pt-6" style={{ borderColor: 'var(--vg-hairline)' }}>
                <h4 className="text-xs font-semibold" style={{ color: 'var(--vg-ink)' }}>
                  Deliverables
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: 'var(--vg-ink-muted)' }}
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--vg-accent)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="sticky bottom-0 flex flex-col gap-3 border-t px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
              style={{
                borderColor: 'var(--vg-hairline)',
                backgroundColor: 'var(--vg-canvas)',
              }}
            >
              <div className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                Typical timeline:{' '}
                <span className="font-semibold" style={{ color: 'var(--vg-ink)' }}>
                  {selectedService.typicalDuration}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = selectedService;
                  setSelectedService(null);
                  onInquireService(chosen);
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[var(--vg-band)] text-[var(--vg-band-ink)] hover:bg-[var(--vg-accent)] hover:text-[#FAF7F2]"
              >
                Inquire About This Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
