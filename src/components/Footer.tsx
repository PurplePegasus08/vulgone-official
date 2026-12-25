import { CONTACT_INFO } from '../data/team';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDisclosure: () => void;
}

export function Footer({ onNavigate, onOpenDisclosure }: FooterProps) {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--vg-band)',
        color: 'var(--vg-band-muted)',
        borderColor: 'var(--vg-band-border)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div
              className="font-display text-lg font-extrabold tracking-[-0.025em]"
              style={{ color: 'var(--vg-band-ink)' }}
            >
              Vulgone<span style={{ color: 'var(--vg-accent)' }}>.</span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed">
              Independent cybersecurity research and AI engineering practice focused on manual
              penetration testing, responsible vulnerability disclosure, LLM security, and resilient
              data systems.
            </p>
            <p className="mt-4 text-xs" style={{ color: 'var(--vg-band-subtle)' }}>
              {CONTACT_INFO.location}
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-bold uppercase tracking-[0.08em]" style={{ color: 'var(--vg-band-ink)' }}>
              Navigation
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('architecture')}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Defense Architecture
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('intel')}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Threat Intel
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('team')}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDisclosure}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Responsible Disclosure
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-bold uppercase tracking-[0.08em]" style={{ color: 'var(--vg-band-ink)' }}>
              Contact
            </div>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.generalEmail}`}
                  className="hover:text-[var(--vg-accent)] transition-colors"
                >
                  {CONTACT_INFO.generalEmail}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-mono tabular-nums hover:text-[var(--vg-accent)] transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[var(--vg-accent)] transition-colors cursor-pointer"
                >
                  Start a Conversation
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--vg-band-border)',
            color: 'var(--vg-band-subtle)',
          }}
        >
          <span>© {new Date().getFullYear()} Vulgone. All rights reserved.</span>
          <span>vulgone.com · Security Research &amp; AI Engineering</span>
        </div>
      </div>
    </footer>
  );
}
