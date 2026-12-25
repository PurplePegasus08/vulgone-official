import { useState } from 'react';
import { ArrowRight, Check, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

interface DefenseScenario {
  id: string;
  tabLabel: string;
  domain: string;
  title: string;
  summary: string;
  track: string;
  exposedStep: {
    label: string;
    detail: string;
  };
  exposedNodes: [string, string, string, string];
  hardenedNodes: [string, string, string, string];
  hardenedControl: {
    label: string;
    detail: string;
  };
  outcomes: string[];
}

const SCENARIOS: DefenseScenario[] = [
  {
    id: 'api-auth',
    tabLabel: 'Web & API Security',
    domain: 'Cybersecurity',
    title: 'Closing broken object-level authorization before launch',
    summary:
      'Many production APIs authenticate who signed in yet forget to verify record ownership on every endpoint. Changing a single identifier exposes another tenant’s invoices or personal records.',
    track: 'Cybersecurity',
    exposedStep: {
      label: 'Direct object lookup',
      detail: 'Authenticated request swaps tenant ID parameter and reads foreign records unimpeded.',
    },
    exposedNodes: ['Client Request', 'Token Check Only', 'Unscoped DB Query', 'Foreign Data Leak'],
    hardenedNodes: ['Client Request', 'Auth + Tenant Scope', 'Bound DB Predicate', 'Authorized Result'],
    hardenedControl: {
      label: 'Tenant-bound enforcement',
      detail: 'Ownership constraints live directly inside the query layer alongside automated regression checks.',
    },
    outcomes: [
      'Maps every user-role pair against REST, GraphQL, and export routes',
      'Delivers minimal line-level patch guidance engineers ship in one sprint',
      'Verifies every deployed fix during a complimentary post-patch retest',
    ],
  },
  {
    id: 'rag-defense',
    tabLabel: 'RAG & LLM Guardrails',
    domain: 'AI Security',
    title: 'Isolating untrusted documents inside enterprise RAG pipelines',
    summary:
      'When assistants read uploaded PDFs, emails, or web pages, hidden instructions inside retrieved text can redirect model behavior or pull data across permission boundaries.',
    track: 'AI Security & Engineering',
    exposedStep: {
      label: 'Flat context mixing',
      detail: 'Unfiltered retrieved chunks blend directly into system prompts with broad tool access.',
    },
    exposedNodes: ['Poisoned Document', 'Shared Vector Store', 'Flat Prompt Merge', 'Policy Bypass'],
    hardenedNodes: ['Ingested Document', 'ACL-Filtered Index', 'Isolated Data Block', 'Grounded Response'],
    hardenedControl: {
      label: 'Architectural trust boundary',
      detail: 'Row-level vector ACLs, delimiter tagging, and human-confirmed tool actions contain hostile inputs.',
    },
    outcomes: [
      'Prevents cross-tenant retrieval leakage inside shared vector databases',
      'Blocks indirect prompt injection and silent markdown exfiltration',
      'Produces grounded citations backed by verifiable source permissions',
    ],
  },
  {
    id: 'mobile-cloud',
    tabLabel: 'Mobile & Network',
    domain: 'Cybersecurity',
    title: 'Hardening Android binaries, TLS paths, and cloud edges',
    summary:
      'Hardcoded API tokens in compiled mobile apps, weak certificate validation, and forgotten staging ports create fast lateral paths from outside your perimeter into internal systems.',
    track: 'Cybersecurity',
    exposedStep: {
      label: 'Exposed client secrets',
      detail: 'Decompiled APK reveals static staging endpoints and long-lived service keys.',
    },
    exposedNodes: ['Compiled APK', 'Static Key Extraction', 'Staging API Access', 'Internal Pivot'],
    hardenedNodes: ['Hardened Binary', 'Short-Lived OAuth', 'Scoped Edge Policy', 'Verified Session'],
    hardenedControl: {
      label: 'Zero static secrets',
      detail: 'Ephemeral session tokens, strict certificate pinning, and segmented cloud ingress eliminate pivots.',
    },
    outcomes: [
      'Combines static decompilation with live runtime hooking on Android',
      'Audits DNS, TLS ciphers, firewall rules, and overly broad cloud IAM roles',
      'Prioritizes fixes by actual exploitability instead of raw scanner volume',
    ],
  },
  {
    id: 'vision-data',
    tabLabel: 'Vision & Data AI',
    domain: 'AI & Data',
    title: 'Stress-testing computer vision and anomaly pipelines',
    summary:
      'High benchmark accuracy hides fragility under real-world glare, compression, spoofing, or distribution drift. We build and test vision and analytics models built to stay dependable in production.',
    track: 'AI Security & Engineering',
    exposedStep: {
      label: 'Brittle boundary checks',
      detail: 'Subtle perturbations or screen-replay spoofs flip model predictions with high confidence.',
    },
    exposedNodes: ['Spoofed Input', 'Single-Frame Model', 'Overconfident Label', 'False Approval'],
    hardenedNodes: ['Live Input Stream', 'Robustness + Checks', 'Calibrated Threshold', 'Verified Decision'],
    hardenedControl: {
      label: 'Robustness & fallback gates',
      detail: 'Adversarial testing, multi-signal consistency, and drift alerts route uncertain cases to review.',
    },
    outcomes: [
      'Evaluates OCR, detection, and classification against spoof and noise sweeps',
      'Turns raw security and operational logs into reproducible anomaly insights',
      'Documents latency, precision/recall, and safe confidence thresholds clearly',
    ],
  },
];

interface DefenseShowcaseProps {
  onDiscussTrack: (payload: { track: string; summary: string }) => void;
}

export function DefenseShowcase({ onDiscussTrack }: DefenseShowcaseProps) {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [mode, setMode] = useState<'hardened' | 'exposed'>('hardened');

  const scenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];
  const nodes = mode === 'hardened' ? scenario.hardenedNodes : scenario.exposedNodes;
  const isHardened = mode === 'hardened';

  return (
    <section
      id="architecture"
      className="on-dark py-20 sm:py-24 lg:py-28"
      style={{
        backgroundColor: 'var(--vg-band)',
        color: 'var(--vg-band-ink)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--vg-accent-on-dark)' }}>
                Defense in Practice
              </p>
              <h2
                className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] sm:text-[2.4rem] leading-[1.14]"
                style={{ color: 'var(--vg-band-ink)', textWrap: 'balance' }}
              >
                See how we close real attack paths—across code, cloud, and AI.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--vg-band-muted)' }}>
                Toggle between exposed and hardened architectures to inspect how Vulgone resolves
                common failure modes across web, API, mobile, RAG, and vision systems.
              </p>
            </div>

            <div
              role="group"
              aria-label="Architecture view state"
              className="inline-flex w-fit items-center gap-1 rounded-lg p-1"
              style={{
                backgroundColor: 'var(--vg-band-surface)',
                border: '1px solid var(--vg-band-border)',
              }}
            >
              <button
                type="button"
                onClick={() => setMode('exposed')}
                className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: !isHardened ? 'var(--vg-danger-soft-dark)' : 'transparent',
                  color: !isHardened ? 'var(--vg-danger-dark)' : 'var(--vg-band-muted)',
                  border: `1px solid ${!isHardened ? 'var(--vg-danger-border-dark)' : 'transparent'}`,
                }}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Exposed Flow
              </button>
              <button
                type="button"
                onClick={() => setMode('hardened')}
                className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: isHardened ? 'var(--vg-accent-on-dark-soft)' : 'transparent',
                  color: isHardened ? 'var(--vg-band-ink)' : 'var(--vg-band-muted)',
                  border: `1px solid ${isHardened ? 'var(--vg-accent-on-dark-border)' : 'transparent'}`,
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Hardened by Vulgone
              </button>
            </div>
          </div>
        </Reveal>

        {/* Scenario selector tabs */}
        <div
          role="tablist"
          aria-label="Defense scenarios"
          className="mt-10 flex gap-2 overflow-x-auto border-b pb-px clean-scroll"
          style={{ borderColor: 'var(--vg-band-border)' }}
        >
          {SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className="relative px-4 py-3 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{ color: active ? 'var(--vg-band-ink)' : 'var(--vg-band-muted)' }}
              >
                {item.tabLabel}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: 'var(--vg-accent-on-dark)' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active scenario visualization */}
        <div key={scenario.id} className="mt-8 animate-fade grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-lg p-6 sm:p-7 surface-band-card">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium" style={{ color: 'var(--vg-band-muted)' }}>
                {scenario.domain} · {isHardened ? 'Hardened Architecture' : 'Vulnerable Path'}
              </span>
              <span
                className="text-xs font-semibold"
                style={{
                  color: isHardened ? 'var(--vg-success-dark)' : 'var(--vg-danger-dark)',
                }}
              >
                {isHardened ? 'Boundary Verified' : 'Risk Exposed'}
              </span>
            </div>

            {/* Exact same animated SVG flow diagram */}
            <div className="my-7 overflow-x-auto clean-scroll">
              <svg
                viewBox="0 0 680 156"
                className="w-full min-w-[560px] h-auto"
                role="img"
                aria-label={`${scenario.tabLabel} ${mode} flow diagram`}
              >
                <defs>
                  <style>{`
                    @keyframes vg-dash-move { to { stroke-dashoffset: -24; } }
                    .vg-flow-line { stroke-dasharray: 6 6; animation: vg-dash-move 1.8s linear infinite; }
                    @media (prefers-reduced-motion: reduce) {
                      .vg-flow-line { animation: none; }
                    }
                  `}</style>
                </defs>

                {[0, 1, 2].map((i) => {
                  const x1 = 148 + i * 170;
                  const x2 = 178 + i * 170;
                  const strokeColor = isHardened
                    ? i >= 1
                      ? 'var(--vg-accent-on-dark)'
                      : 'var(--vg-band-subtle)'
                    : i === 2
                      ? 'var(--vg-danger-dark)'
                      : 'var(--vg-band-muted)';
                  return (
                    <g key={i}>
                      <line
                        x1={x1}
                        y1="78"
                        x2={x2}
                        y2="78"
                        stroke={strokeColor}
                        strokeWidth="2"
                        className="vg-flow-line"
                      />
                      <polygon
                        points={`${x2},78 ${x2 - 6},74 ${x2 - 6},82`}
                        fill={strokeColor}
                      />
                    </g>
                  );
                })}

                {nodes.map((label, i) => {
                  const x = 8 + i * 170;
                  const isHighlight = isHardened ? i === 1 || i === 3 : i === 3;
                  const borderColor = isHighlight
                    ? isHardened
                      ? 'var(--vg-accent-on-dark)'
                      : 'var(--vg-danger-dark)'
                    : 'var(--vg-band-border)';
                  const indexColor = isHighlight
                    ? isHardened
                      ? 'var(--vg-accent-on-dark)'
                      : 'var(--vg-danger-dark)'
                    : 'var(--vg-band-subtle)';

                  const words = label.split(' ');
                  const needsWrap = label.length > 16 && words.length >= 2;
                  const line1 = needsWrap ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : label;
                  const line2 = needsWrap ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';

                  return (
                    <g key={`${mode}-${label}`}>
                      <rect
                        x={x}
                        y="30"
                        width="140"
                        height="96"
                        rx="8"
                        fill="var(--vg-band)"
                        stroke={borderColor}
                        strokeWidth={isHighlight ? 1.8 : 1.2}
                      />
                      <text
                        x={x + 14}
                        y="55"
                        fill={indexColor}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        0{i + 1}
                      </text>
                      <text
                        x={x + 14}
                        y="81"
                        fill="var(--vg-band-ink)"
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {line1}
                      </text>
                      {needsWrap ? (
                        <text
                          x={x + 14}
                          y="99"
                          fill="var(--vg-band-muted)"
                          fontSize="12"
                          fontWeight="500"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {line2}
                        </text>
                      ) : (
                        <text
                          x={x + 14}
                          y="102"
                          fill="var(--vg-band-subtle)"
                          fontSize="10.5"
                          fontFamily="Manrope, sans-serif"
                        >
                          {isHardened
                            ? i === 0
                              ? 'Entry point'
                              : i === 1
                                ? 'Control enforced'
                                : i === 2
                                  ? 'Scoped layer'
                                  : 'Safe output'
                            : i === 0
                              ? 'Entry point'
                              : i === 1
                                ? 'Weak check'
                                : i === 2
                                  ? 'Unscoped path'
                                  : 'Exposure'}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div
              className="border-t pt-4 text-xs leading-relaxed"
              style={{ borderColor: 'var(--vg-band-border)' }}
            >
              <span
                className="font-semibold"
                style={{ color: isHardened ? 'var(--vg-band-ink)' : 'var(--vg-danger-dark)' }}
              >
                {isHardened ? scenario.hardenedControl.label : scenario.exposedStep.label}:
              </span>{' '}
              <span style={{ color: 'var(--vg-band-muted)' }}>
                {isHardened ? scenario.hardenedControl.detail : scenario.exposedStep.detail}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-lg p-6 sm:p-7 surface-band-card">
            <div>
              <h3
                className="font-editorial text-2xl font-medium leading-snug tracking-tight"
                style={{ color: 'var(--vg-band-ink)' }}
              >
                {scenario.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--vg-band-muted)' }}>
                {scenario.summary}
              </p>

              <div
                className="mt-6 border-t pt-5"
                style={{ borderColor: 'var(--vg-band-border)' }}
              >
                <div className="text-xs font-semibold" style={{ color: 'var(--vg-band-ink)' }}>
                  What You Receive
                </div>
                <ul className="mt-3 space-y-2.5">
                  {scenario.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed"
                      style={{ color: 'var(--vg-band-muted)' }}
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--vg-accent-on-dark)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onDiscussTrack({
                  track: scenario.track,
                  summary: `Focus area: ${scenario.tabLabel}\nObjective: ${scenario.title}`,
                })
              }
              className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer bg-[var(--vg-band-ink)] text-[var(--vg-band)] hover:bg-[var(--vg-accent-on-dark)]"
            >
              Discuss a Similar Scope
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
