import { ArrowRight } from 'lucide-react';
import { CryptoLatticeCanvas } from './SecurityMotion';

interface HeroProps {
  onStartScope: () => void;
  onExploreIntel: () => void;
  onSelectServiceDomain: (domain: 'cybersecurity' | 'ai') => void;
}

const PRACTICE_PILLARS = [
  {
    index: '01',
    title: 'Offensive Security',
    detail: 'Web, API, Android & network penetration testing',
    domain: 'cybersecurity' as const,
  },
  {
    index: '02',
    title: 'Code & Architecture',
    detail: 'Manual repository audits and trust-boundary reviews',
    domain: 'cybersecurity' as const,
  },
  {
    index: '03',
    title: 'LLM & RAG Security',
    detail: 'Prompt-injection red teaming and pipeline hardening',
    domain: 'ai' as const,
  },
  {
    index: '04',
    title: 'Applied AI & Data',
    detail: 'Adversarial testing, vision, chatbots & analytics',
    domain: 'ai' as const,
  },
];

export function Hero({
  onStartScope,
  onExploreIntel,
  onSelectServiceDomain,
}: HeroProps) {
  return (
    <section
      id="top"
      className="arch-grid relative pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
      style={{ backgroundColor: 'var(--vg-canvas)' }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="animate-settle flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <p
              className="text-xs font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--vg-accent)' }}
            >
              Cybersecurity Research &amp; AI Engineering · New Delhi
            </p>

            <h1
              className="mt-6 font-display font-extrabold tracking-[-0.035em] leading-[1.03]"
              style={{
                color: 'var(--vg-ink)',
                fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)',
                textWrap: 'balance',
              }}
            >
              Find critical flaws before attackers—across code, cloud, and AI.
            </h1>

            <p
              className="mt-7 max-w-xl text-[15px] sm:text-[17px] leading-[1.72]"
              style={{ color: 'var(--vg-ink-muted)' }}
            >
              Vulgone is an independent team of security researchers and ML engineers focused first on
              manual penetration testing and responsible vulnerability disclosure—extended with
              LLM red-teaming, adversarial robustness testing, secure RAG, computer vision, and data
              analysis.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartScope}
                className="btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Defense Architecture
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreIntel}
                className="inline-flex min-h-[44px] items-center justify-center px-0.5 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--vg-accent)]"
                style={{
                  color: 'var(--vg-ink)',
                  borderBottom: '1.5px solid var(--vg-ink)',
                }}
              >
                Read Threat Intel
              </button>
            </div>
          </div>

          <div className="animate-settle lg:col-span-6" style={{ animationDelay: '90ms' }}>
            <div
              className="relative h-full min-h-[290px] sm:min-h-[360px] lg:min-h-[450px] overflow-hidden rounded-[4px]"
              style={{
                backgroundColor: '#171A20',
                border: '1px solid var(--vg-hairline-strong)',
                boxShadow: 'var(--vg-shadow-card)',
              }}
            >
              <CryptoLatticeCanvas />
            </div>
          </div>
        </div>

        {/* Full-width 4-column practice index strip below the split */}
        <div
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y"
          style={{
            borderColor: 'var(--vg-hairline)',
            backgroundColor: 'var(--vg-surface-soft)',
          }}
        >
          {PRACTICE_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.index}
              type="button"
              onClick={() => onSelectServiceDomain(pillar.domain)}
              className={`group flex flex-col items-start py-7 px-5 sm:px-6 text-left transition-colors duration-150 cursor-pointer hover:bg-[var(--vg-surface)] ${
                idx > 0 ? 'border-t sm:border-t-0 lg:border-l border-[var(--vg-hairline)]' : ''
              } ${idx === 1 ? 'sm:border-l border-[var(--vg-hairline)]' : ''} ${
                idx === 2 ? 'sm:border-t lg:border-t-0 border-[var(--vg-hairline)]' : ''
              } ${idx === 3 ? 'sm:border-t sm:border-l lg:border-t-0 border-[var(--vg-hairline)]' : ''}`}
            >
              <span className="font-mono text-xs font-medium tabular-nums" style={{ color: 'var(--vg-accent)' }}>
                {pillar.index}.
              </span>
              <span
                className="mt-2.5 font-display text-[15px] font-bold transition-colors group-hover:text-[var(--vg-accent)]"
                style={{ color: 'var(--vg-ink)' }}
              >
                {pillar.title}
              </span>
              <span
                className="mt-1.5 text-[13px] leading-relaxed"
                style={{ color: 'var(--vg-ink-soft)' }}
              >
                {pillar.detail}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
