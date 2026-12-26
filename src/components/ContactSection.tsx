import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/team';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  transferredScope: { track: string; summary: string } | null;
  onClearTransferredScope: () => void;
  onNotify: (msg: string) => void;
}

interface InquiryReceipt {
  referenceId: string;
  receivedAt: string;
  nextStep: string;
}

export function ContactSection({
  transferredScope,
  onClearTransferredScope,
  onNotify,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceTrack, setServiceTrack] = useState('Cybersecurity');
  const [scopeSummary, setScopeSummary] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);
  const [copiedGeneral, setCopiedGeneral] = useState(false);

  useEffect(() => {
    if (transferredScope) {
      setServiceTrack(transferredScope.track);
      setScopeSummary(transferredScope.summary);
      setMessage((prev) =>
        prev.trim()
          ? prev
          : 'We would like to schedule a scoping conversation for the selected security/AI assessment.'
      );
      setReceipt(null);
    }
  }, [transferredScope]);

  const handleCopyGeneral = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.generalEmail);
      setCopiedGeneral(true);
      onNotify(`Copied ${CONTACT_INFO.generalEmail}`);
      setTimeout(() => setCopiedGeneral(false), 1800);
    } catch {
      onNotify(CONTACT_INFO.generalEmail);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          serviceTrack,
          scopeSummary,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Could not submit inquiry. Please review the form.');
      } else {
        setReceipt(data);
        onClearTransferredScope();
        onNotify(`Inquiry ${data.referenceId} received`);
      }
    } catch {
      setError('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 lg:py-32 border-t"
      style={{
        backgroundColor: 'var(--vg-surface-alt)',
        borderColor: 'var(--vg-hairline)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--vg-accent)' }}>
                Start a Conversation
              </p>
              <h2
                className="mt-3 font-editorial text-3xl font-bold tracking-[-0.03em] sm:text-[2.6rem] leading-[1.1]"
                style={{ color: 'var(--vg-ink)', textWrap: 'balance' }}
              >
                Scope an engagement or talk directly with our researchers.
              </h2>
              <p
                className="mt-4 text-[15px] leading-relaxed"
                style={{ color: 'var(--vg-ink-muted)' }}
              >
                Whether you need a pre-launch penetration test, an LLM red-team review, or a secure
                RAG architecture, send over the high-level context and we will reply with a clear
                plan.
              </p>

              <dl
                className="mt-10 space-y-5 border-t pt-8 text-sm"
                style={{ borderColor: 'var(--vg-hairline)' }}
              >
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--vg-accent)' }} />
                  <div>
                    <dt className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                      General &amp; Security Email
                    </dt>
                    <dd className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${CONTACT_INFO.generalEmail}`}
                        className="font-semibold transition-colors hover:text-[var(--vg-accent)]"
                        style={{ color: 'var(--vg-ink)' }}
                      >
                        {CONTACT_INFO.generalEmail}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyGeneral}
                        aria-label="Copy security email"
                        className="cursor-pointer"
                        style={{
                          color: copiedGeneral ? 'var(--vg-success-text)' : 'var(--vg-ink-soft)',
                        }}
                      >
                        {copiedGeneral ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--vg-accent)' }} />
                  <div>
                    <dt className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                      Direct Line
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="font-mono text-sm font-medium tabular-nums transition-colors hover:text-[var(--vg-accent)]"
                        style={{ color: 'var(--vg-ink)' }}
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--vg-accent)' }} />
                  <div>
                    <dt className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                      Location
                    </dt>
                    <dd className="mt-0.5 font-medium" style={{ color: 'var(--vg-ink)' }}>
                      {CONTACT_INFO.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="surface-card rounded-[4px] p-6 sm:p-8">
                {receipt ? (
                  <div className="py-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        className="h-6 w-6 shrink-0"
                        style={{ color: 'var(--vg-success-text)' }}
                      />
                      <div>
                        <h3
                          className="font-editorial text-xl font-medium"
                          style={{ color: 'var(--vg-ink)' }}
                        >
                          Inquiry Received
                        </h3>
                        <p className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                          Reference:{' '}
                          <span
                            className="font-mono font-semibold"
                            style={{ color: 'var(--vg-ink)' }}
                          >
                            {receipt.referenceId}
                          </span>
                        </p>
                      </div>
                    </div>
                    <p
                      className="mt-5 text-sm leading-relaxed"
                      style={{ color: 'var(--vg-ink-muted)' }}
                    >
                      {receipt.nextStep}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setName('');
                        setEmail('');
                        setCompany('');
                        setScopeSummary('');
                        setMessage('');
                      }}
                      className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md px-4 py-2 text-xs font-semibold transition-colors hover:bg-[var(--vg-surface-muted)] cursor-pointer"
                      style={{
                        border: '1px solid var(--vg-hairline)',
                        color: 'var(--vg-ink)',
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {scopeSummary && (
                      <div
                        className="rounded-md p-4"
                        style={{
                          backgroundColor: 'var(--vg-accent-soft)',
                          border: '1px solid var(--vg-accent-border)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-xs font-semibold"
                            style={{ color: 'var(--vg-accent)' }}
                          >
                            Selected Focus Area
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setScopeSummary('');
                              onClearTransferredScope();
                            }}
                            className="text-xs transition-colors hover:text-[var(--vg-ink)] cursor-pointer"
                            style={{ color: 'var(--vg-ink-muted)' }}
                          >
                            Remove
                          </button>
                        </div>
                        <pre
                          className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed"
                          style={{ color: 'var(--vg-ink)' }}
                        >
                          {scopeSummary}
                        </pre>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block text-xs font-semibold"
                          style={{ color: 'var(--vg-ink)' }}
                        >
                          Your Name *
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-sm placeholder:text-[#B6C0CE] placeholder:opacity-100"
                          style={{
                            backgroundColor: 'var(--vg-canvas)',
                            border: '1px solid var(--vg-hairline-strong)',
                            color: 'var(--vg-ink)',
                          }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-email"
                          className="block text-xs font-semibold"
                          style={{ color: 'var(--vg-ink)' }}
                        >
                          Work Email *
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-sm placeholder:text-[#B6C0CE] placeholder:opacity-100"
                          style={{
                            backgroundColor: 'var(--vg-canvas)',
                            border: '1px solid var(--vg-hairline-strong)',
                            color: 'var(--vg-ink)',
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inq-company"
                          className="block text-xs font-semibold"
                          style={{ color: 'var(--vg-ink)' }}
                        >
                          Organization (Optional)
                        </label>
                        <input
                          id="inq-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company or team"
                          className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-sm placeholder:text-[#B6C0CE] placeholder:opacity-100"
                          style={{
                            backgroundColor: 'var(--vg-canvas)',
                            border: '1px solid var(--vg-hairline-strong)',
                            color: 'var(--vg-ink)',
                          }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-track"
                          className="block text-xs font-semibold"
                          style={{ color: 'var(--vg-ink)' }}
                        >
                          Primary Focus
                        </label>
                        <select
                          id="inq-track"
                          value={serviceTrack}
                          onChange={(e) => setServiceTrack(e.target.value)}
                          className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-sm"
                          style={{
                            backgroundColor: 'var(--vg-canvas)',
                            border: '1px solid var(--vg-hairline-strong)',
                            color: 'var(--vg-ink)',
                          }}
                        >
                          <option value="Cybersecurity">Cybersecurity Pentesting</option>
                          <option value="AI Security & Engineering">AI Security &amp; Engineering</option>
                          <option value="Hybrid Cybersecurity + AI">Hybrid Cybersecurity + AI</option>
                          <option value="Advisory / Retainer">Advisory &amp; Research</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-message"
                        className="block text-xs font-semibold"
                        style={{ color: 'var(--vg-ink)' }}
                      >
                        Project Overview *
                      </label>
                      <textarea
                        id="inq-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share what you are building, target systems or AI pipelines, and preferred timing..."
                        className="mt-1.5 w-full resize-y rounded-[3px] px-3 py-2.5 text-sm leading-relaxed placeholder:text-[#B6C0CE] placeholder:opacity-100"
                        style={{
                          backgroundColor: 'var(--vg-canvas)',
                          border: '1px solid var(--vg-hairline-strong)',
                          color: 'var(--vg-ink)',
                        }}
                      />
                    </div>

                    {error && (
                      <div
                        className="rounded-md px-3.5 py-2.5 text-xs"
                        style={{
                          backgroundColor: 'var(--vg-error-bg)',
                          border: '1px solid var(--vg-error-border)',
                          color: 'var(--vg-error-text)',
                        }}
                      >
                        {error}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="text-xs" style={{ color: 'var(--vg-ink-muted)' }}>
                        Replies directly from{' '}
                        <span className="font-medium" style={{ color: 'var(--vg-ink)' }}>
                          security@vulgone.com
                        </span>
                        .
                      </span>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[3px] px-6 py-2.5 text-sm font-semibold disabled:opacity-50 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          'Send Inquiry'
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
