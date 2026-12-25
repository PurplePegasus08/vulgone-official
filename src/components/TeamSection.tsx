import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { METHODOLOGY_STEPS, TEAM_MEMBERS } from '../data/team';
import { Reveal } from './Reveal';

export function TeamSection({ onNotify }: { onNotify: (msg: string) => void }) {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      onNotify(`Copied ${email}`);
      setTimeout(() => setCopiedEmail(null), 1800);
    } catch {
      onNotify(`Email: ${email}`);
    }
  };

  return (
    <section
      id="team"
      className="py-20 sm:py-24 lg:py-28"
      style={{ backgroundColor: 'var(--vg-surface-alt)' }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--vg-accent)' }}>
              How We Work
            </p>
            <h2
              className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] sm:text-[2.4rem] leading-[1.14]"
              style={{ color: 'var(--vg-ink)', textWrap: 'balance' }}
            >
              Direct researcher access, clear reporting, zero noise.
            </h2>
          </div>

          <div
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y"
            style={{
              borderColor: 'var(--vg-hairline)',
              backgroundColor: 'var(--vg-surface-soft)',
            }}
          >
            {METHODOLOGY_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={`py-7 px-4 sm:px-5 ${
                  idx > 0 ? 'border-t sm:border-t-0 lg:border-l border-[var(--vg-hairline)]' : ''
                } ${idx === 1 ? 'sm:border-l border-[var(--vg-hairline)]' : ''} ${
                  idx === 2 ? 'sm:border-t lg:border-t-0 border-[var(--vg-hairline)]' : ''
                } ${idx === 3 ? 'sm:border-t sm:border-l lg:border-t-0 border-[var(--vg-hairline)]' : ''}`}
              >
                <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--vg-accent)' }}>
                  {item.step}.
                </span>
                <h3
                  className="mt-3 font-display text-base font-semibold"
                  style={{ color: 'var(--vg-ink)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2 text-xs leading-relaxed"
                  style={{ color: 'var(--vg-ink-muted)' }}
                >
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--vg-accent)' }}>
                The Team
              </p>
              <h2
                className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em]"
                style={{ color: 'var(--vg-ink)' }}
              >
                Independent researchers &amp; AI engineers.
              </h2>
            </div>
            <p className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
              Direct communication with the people running your assessment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => {
              const copied = copiedEmail === member.email;
              return (
                <article
                  key={member.id}
                  className="surface-card flex flex-col justify-between rounded-lg p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-md font-display text-sm font-semibold tracking-tight"
                        style={{
                          backgroundColor: 'var(--vg-band)',
                          color: 'var(--vg-band-ink)',
                          border: '1px solid var(--vg-hairline-strong)',
                        }}
                      >
                        {member.initials}
                      </div>
                      <span
                        className="text-[11px] font-medium"
                        style={{ color: 'var(--vg-ink-soft)' }}
                      >
                        {member.discipline}
                      </span>
                    </div>

                    <h3
                      className="mt-5 font-display text-lg font-semibold"
                      style={{ color: 'var(--vg-ink)' }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="mt-0.5 text-xs font-medium"
                      style={{ color: 'var(--vg-accent)' }}
                    >
                      {member.role}
                    </p>
                    <p
                      className="mt-3 text-xs leading-relaxed"
                      style={{ color: 'var(--vg-ink-muted)' }}
                    >
                      {member.focus}
                    </p>
                  </div>

                  <div
                    className="mt-6 flex items-center justify-between gap-2 border-t pt-4"
                    style={{ borderColor: 'var(--vg-hairline)' }}
                  >
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium transition-colors hover:text-[var(--vg-accent)]"
                      style={{ color: 'var(--vg-ink)' }}
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--vg-ink-soft)' }} />
                      <span className="truncate">{member.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(member.email)}
                      aria-label={`Copy email for ${member.name}`}
                      className="shrink-0 transition-colors hover:text-[var(--vg-ink)] cursor-pointer"
                      style={{
                        color: copied ? 'var(--vg-success-text)' : 'var(--vg-ink-soft)',
                      }}
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
