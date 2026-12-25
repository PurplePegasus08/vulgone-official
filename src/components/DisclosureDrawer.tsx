import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DisclosureForm } from './DisclosureForm';

interface DisclosureDrawerProps {
  open: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function DisclosureDrawer({ open, onClose, onNotify }: DisclosureDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end backdrop-blur-[2px] animate-fade"
      style={{ backgroundColor: 'var(--vg-scrim)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Responsible disclosure report"
    >
      <div
        className="animate-drawer clean-scroll flex h-full w-full max-w-4xl flex-col shadow-2xl overflow-y-auto"
        style={{
          backgroundColor: 'var(--vg-band)',
          color: 'var(--vg-band-ink)',
          borderLeft: '1px solid var(--vg-band-border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between border-b backdrop-blur-sm px-6 py-4"
          style={{
            borderColor: 'var(--vg-band-border)',
            backgroundColor: 'var(--vg-band)',
          }}
        >
          <div className="text-sm font-display font-bold" style={{ color: 'var(--vg-band-ink)' }}>
            Responsible Disclosure Intake
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close disclosure drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] transition-colors hover:bg-[var(--vg-band-surface)] cursor-pointer"
            style={{
              border: '1px solid var(--vg-band-border)',
              color: 'var(--vg-band-ink)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 p-6 sm:p-8">
          <DisclosureForm onNotify={onNotify} />
        </div>
      </div>
    </div>
  );
}
