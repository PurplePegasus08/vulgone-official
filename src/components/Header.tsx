import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onOpenDisclosure: () => void;
}

const NAV_LINKS: Array<{
  label: string;
  target: string;
  opensDisclosure?: boolean;
}> = [
  { label: 'Services', target: 'services' },
  { label: 'Architecture', target: 'architecture' },
  { label: 'Threat Intel', target: 'intel' },
  { label: 'Team', target: 'team' },
  { label: 'Disclosure', target: 'disclosure', opensDisclosure: true },
];

export function Header({ onNavigate, onOpenDisclosure }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    target: string,
    opensDisclosure?: boolean
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (opensDisclosure) {
      onOpenDisclosure();
      return;
    }
    onNavigate(target);
  };

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: scrolled ? 'var(--vg-canvas-header)' : 'transparent',
        borderBottom: `1px solid ${scrolled ? 'var(--vg-hairline)' : 'transparent'}`,
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single clean text wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
          style={{ color: 'var(--vg-ink)' }}
        >
          Vulgone
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
          style={{ color: 'var(--vg-ink-muted)' }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={`#${link.target}`}
              onClick={(e) => handleLinkClick(e, link.target, link.opensDisclosure)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--vg-ink)] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[var(--vg-ink)] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer bg-[var(--vg-band)] text-[var(--vg-band-ink)] hover:bg-[var(--vg-accent)] hover:text-[#FAF7F2]"
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden cursor-pointer"
            style={{
              backgroundColor: 'var(--vg-surface)',
              border: '1px solid var(--vg-hairline)',
              color: 'var(--vg-ink)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div
          className="animate-fade px-5 pb-5 pt-3 md:hidden"
          style={{
            backgroundColor: 'var(--vg-surface)',
            borderBottom: '1px solid var(--vg-hairline)',
          }}
        >
          <nav
            className="flex flex-col divide-y"
            style={{ borderColor: 'var(--vg-hairline)' }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={`#${link.target}`}
                onClick={(e) => handleLinkClick(e, link.target, link.opensDisclosure)}
                className="flex min-h-[44px] items-center text-sm font-medium transition-colors hover:text-[var(--vg-accent)]"
                style={{ color: 'var(--vg-ink)', borderColor: 'var(--vg-hairline)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer bg-[var(--vg-band)] text-[var(--vg-band-ink)] hover:bg-[var(--vg-accent)] hover:text-[#FAF7F2]"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}
