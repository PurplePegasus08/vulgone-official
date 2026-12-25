import { ArrowRight } from 'lucide-react';
import { CryptoLatticeCanvas } from './SecurityMotion';
import { ThemeToggle, type VulgoneTheme } from './ThemeToggle';

interface HeroProps {
  theme: VulgoneTheme;
  onThemeChange: (theme: VulgoneTheme) => void;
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
  theme,
  onThemeChange,
  onStartScope,
  onExploreIntel,
  onSelectServiceDomain,
}: HeroProps) {
  return (
    <section
      id="top"
      className="arch-grid relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
      style={{ backgroundColor: 'var(--vg-canvas)' }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Subtle top row: descriptor left, Stone/Light toggle right (keeps <header> clean) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--vg-hairline)' }}>
          <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--vg-ink-muted)' }}>
            Cybersecurity Research &amp; AI Engineering · New Delhi
          </p>
          <ThemeToggle theme={theme} onChange={onThemeChange} />
        </div>

        {/* Main asymmetric 2-column split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-settle flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <h1
              className="font-editorial font-medium tracking-[-0.025em] leading-[1.07]"
              style={{
                color: 'var(--vg-ink)',
                fontSize: 'clamp(2.35rem, 4.15vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Find critical flaws before attackers—across code, cloud, and{' '}
              <em className="italic font-normal" style={{ color: 'var(--vg-accent)' }}>
                AI.
              </em>
            </h1>

            <p
              className="mt-6 max-w-xl text-[15px] sm:text-base leading-[1.7]"
              style={{ color: 'var(--vg-ink-muted)' }}
            >
              Vulgone is an independent team of security researchers and ML engineers focused first on
              manual penetration testing and responsible vulnerability disclosure—extended with
              LLM red-teaming, adversarial robustness testing, secure RAG, computer vision, and data
              analysis.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartScope}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer bg-[var(--vg-band)] text-[var(--vg-band-ink)] hover:bg-[var(--vg-accent)] hover:text-[#FAF7F2]"
                style={{ boxShadow: '0 8px 20px -12px rgba(20,16,12,0.4)' }}
              >
                Explore Defense Architecture
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreIntel}
                className="inline-flex min-h-[44px] items-center justify-center px-1 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--vg-accent)]"
                style={{
                  color: 'var(--vg-ink)',
                  borderBottom: '1px solid var(--vg-hairline-strong)',
                }}
              >
                Read Threat Intel
              </button>
            </div>
          </div>

          <div className="animate-settle lg:col-span-6" style={{ animationDelay: '90ms' }}>
            <div
              className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[430px] overflow-hidden rounded-lg"
              style={{
                backgroundColor: 'var(--vg-surface-muted)',
                border: '1px solid var(--vg-hairline-strong)',
                boxShadow: 'inset 0 1px 0 var(--vg-metallic-sheen), var(--vg-shadow-card)',
              }}
            >
              <CryptoLatticeCanvas theme={theme} />
            </div>
          </div>
        </div>

        {/* Full-width 4-column practice index strip below the split */}
        <div
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y"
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
              className={`group flex flex-col items-start py-6 px-4 sm:px-5 text-left transition-colors duration-150 cursor-pointer hover:bg-[var(--vg-surface)] ${
                idx > 0 ? 'border-t sm:border-t-0 lg:border-l border-[var(--vg-hairline)]' : ''
              } ${idx === 1 ? 'sm:border-l border-[var(--vg-hairline)]' : ''} ${
                idx === 2 ? 'sm:border-t lg:border-t-0 border-[var(--vg-hairline)]' : ''
              } ${idx === 3 ? 'sm:border-t sm:border-l lg:border-t-0 border-[var(--vg-hairline)]' : ''}`}
            >
              <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--vg-accent)' }}>
                {pillar.index}.
              </span>
              <span
                className="mt-2 font-display text-[15px] font-semibold transition-colors group-hover:text-[var(--vg-accent)]"
                style={{ color: 'var(--vg-ink)' }}
              >
                {pillar.title}
              </span>
              <span
                className="mt-1.5 text-[13px] leading-relaxed"
                style={{ color: 'var(--vg-ink-muted)' }}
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
