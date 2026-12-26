import { useState, type FormEvent } from 'react';
import { CheckCircle2, Download, Loader2, Shield } from 'lucide-react';

interface DisclosureResponse {
  ticketId: string;
  receivedAt: string;
  sha256Digest: string;
  nextStep: string;
  receipt: Record<string, string>;
}

const CATEGORIES = [
  'Web Application Flaw (XSS, SQLi, SSRF)',
  'API Authorization / BOLA / IDOR',
  'Authentication or Session Bypass',
  'Mobile / Android Security Flaw',
  'Network / Cloud Misconfiguration',
  'LLM Prompt Injection / AI Data Leak',
  'Other Security Vulnerability',
];

const SEVERITIES = ['Critical', 'High', 'Medium', 'Low', 'Informational'] as const;

export function DisclosureForm({ onNotify }: { onNotify: (msg: string) => void }) {
  const [asset, setAsset] = useState('');
  const [category, setCategory] = useState(CATEGORIES[1]);
  const [severity, setSeverity] = useState<(typeof SEVERITIES)[number]>('High');
  const [title, setTitle] = useState('');
  const [stepsToReproduce, setStepsToReproduce] = useState('');
  const [impact, setImpact] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [pgpFingerprint, setPgpFingerprint] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DisclosureResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const random = crypto.getRandomValues(new Uint8Array(4));
      const code = Array.from(random, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
      const ticketId = `VLG-DISC-${new Date().getUTCFullYear()}-${code}`;
      const receivedAt = new Date().toISOString();
      const receiptData = {
        status: 'LOCAL EMAIL DRAFT — NOT SUBMITTED',
        ticketId,
        preparedAt: receivedAt,
        asset: asset.trim(),
        category,
        severity,
        title: title.trim(),
        stepsToReproduce: stepsToReproduce.trim(),
        impact: impact.trim(),
        reporterName: reporterName.trim() || 'Anonymous Researcher',
        reporterEmail: reporterEmail.trim(),
        pgpFingerprint: pgpFingerprint.trim(),
        submissionAddress: 'security@vulgone.com',
      };
      const digest = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(JSON.stringify(receiptData))
      );
      const sha256Digest = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
      const body = [
        'Responsible disclosure report',
        `Local reference: ${ticketId}`,
        `Affected asset: ${asset}`,
        `Category: ${category}`,
        `Severity: ${severity}`,
        `Title: ${title}`,
        `Researcher: ${reporterName || 'Anonymous Researcher'}`,
        `Contact: ${reporterEmail}`,
        `PGP fingerprint: ${pgpFingerprint || 'Not provided'}`,
        '',
        'Steps to reproduce:',
        stepsToReproduce,
        '',
        'Observed impact:',
        impact || 'Not provided',
        '',
        `Local receipt SHA-256: ${sha256Digest}`,
        'This email was prepared locally. The report is not submitted until you send this email.',
      ].join('\\n');
      const mailto = `mailto:security@vulgone.com?subject=${encodeURIComponent(`Responsible Disclosure: ${title}`)}&body=${encodeURIComponent(body)}`;

      setResult({
        ticketId,
        receivedAt,
        sha256Digest,
        nextStep: 'An email draft has been prepared. Send it to security@vulgone.com to submit your report. This local receipt does not mean Vulgone has received or accepted the report.',
        receipt: { ...receiptData, sha256Digest },
      });
      window.location.href = mailto;
      onNotify('Disclosure email draft prepared — send it from your email app');
    } catch {
      setError('Could not prepare a local receipt in this browser. You can email security@vulgone.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const downloadReceipt = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result.receipt, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.ticketId}-receipt.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fieldStyle = {
    backgroundColor: 'var(--vg-band)',
    border: '1px solid var(--vg-hairline-strong)',
    color: 'var(--vg-band-ink)',
  };

  if (result) {
    return (
      <div className="mx-auto max-w-2xl rounded-[4px] p-7 surface-band-card">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0" style={{ color: 'var(--vg-success-dark)' }} />
          <div>
            <h3 className="font-editorial text-xl font-bold" style={{ color: 'var(--vg-band-ink)' }}>
              Local Receipt Prepared
            </h3>
            <p className="text-xs" style={{ color: 'var(--vg-band-muted)' }}>
              {result.nextStep}
            </p>
          </div>
        </div>

        <dl
          className="mt-6 space-y-3 border-y py-5 text-xs"
          style={{ borderColor: 'var(--vg-band-border)' }}
        >
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt style={{ color: 'var(--vg-band-muted)' }}>Tracking Ticket ID</dt>
            <dd className="font-mono font-semibold tabular-nums" style={{ color: 'var(--vg-band-ink)' }}>
              {result.ticketId}
            </dd>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt style={{ color: 'var(--vg-band-muted)' }}>Local Preparation Time (UTC)</dt>
            <dd className="font-mono tabular-nums" style={{ color: 'var(--vg-band-ink)' }}>
              {new Date(result.receivedAt).toISOString().replace('T', ' ').slice(0, 19)} UTC
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt style={{ color: 'var(--vg-band-muted)' }}>Local Receipt SHA-256</dt>
            <dd className="break-all font-mono text-[11px]" style={{ color: 'var(--vg-band-muted)' }}>
              {result.sha256Digest}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={downloadReceipt}
            className="btn-dark inline-flex min-h-[42px] items-center gap-2 rounded-[3px] px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download JSON Receipt
          </button>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setAsset('');
              setTitle('');
              setStepsToReproduce('');
              setImpact('');
            }}
            className="inline-flex min-h-[42px] items-center justify-center rounded-md px-4 py-2 text-xs font-semibold transition-colors hover:bg-[var(--vg-band-elevated)] cursor-pointer"
            style={{
              border: '1px solid var(--vg-band-border)',
              color: 'var(--vg-band-ink)',
            }}
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4 space-y-5">
        <div>
          <h3 className="font-editorial text-xl font-bold" style={{ color: 'var(--vg-band-ink)' }}>
            Responsible Disclosure
          </h3>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--vg-band-muted)' }}>
            Found a security vulnerability affecting Vulgone or a coordinated partner asset? Report
            it responsibly using this structured intake form. Every valid report receives a unique
            tracking ticket and integrity digest.
          </p>
        </div>

        <div className="rounded-lg p-5 space-y-3 text-xs surface-band-card">
          <div className="flex items-center gap-2 font-semibold" style={{ color: 'var(--vg-band-ink)' }}>
            <Shield className="h-4 w-4" style={{ color: 'var(--vg-accent-on-dark)' }} />
            Safe Harbor Guidelines
          </div>
          <p className="leading-relaxed" style={{ color: 'var(--vg-band-muted)' }}>
            · Avoid accessing, modifying, or exfiltrating customer data beyond minimal proof.
          </p>
          <p className="leading-relaxed" style={{ color: 'var(--vg-band-muted)' }}>
            · Do not run destructive payloads or denial-of-service floods against live services.
          </p>
          <p className="leading-relaxed" style={{ color: 'var(--vg-band-muted)' }}>
            · Direct encrypted inquiries can also be sent to{' '}
            <a
              href="mailto:security@vulgone.com"
              className="hover:underline"
              style={{ color: 'var(--vg-accent-on-dark)' }}
            >
              security@vulgone.com
            </a>
            .
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="lg:col-span-8 rounded-lg p-5 sm:p-6 space-y-5 surface-band-card"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="disc-asset" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              Affected Asset / URL *
            </label>
            <input
              id="disc-asset"
              type="text"
              required
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              placeholder="https://api.example.com/v1/..."
              className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-xs placeholder:text-[#B6C0CE] placeholder:opacity-100"
              style={fieldStyle}
            />
          </div>

          <div>
            <label htmlFor="disc-category" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              Vulnerability Class
            </label>
            <select
              id="disc-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-md px-3 py-2.5 text-xs"
              style={fieldStyle}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="disc-title" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              Report Title *
            </label>
            <input
              id="disc-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Missing ownership check on invoice download endpoint"
              className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-xs placeholder:text-[#B6C0CE] placeholder:opacity-100"
              style={fieldStyle}
            />
          </div>

          <div>
            <label htmlFor="disc-severity" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              Estimated Severity
            </label>
            <select
              id="disc-severity"
              value={severity}
              onChange={(e) => setSeverity(e.target.value as (typeof SEVERITIES)[number])}
              className="mt-1.5 w-full rounded-md px-3 py-2.5 text-xs"
              style={fieldStyle}
            >
              {SEVERITIES.map((sev) => (
                <option key={sev} value={sev}>
                  {sev}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="disc-steps" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
            Steps to Reproduce / Proof of Concept *
          </label>
          <textarea
            id="disc-steps"
            required
            rows={4}
            value={stepsToReproduce}
            onChange={(e) => setStepsToReproduce(e.target.value)}
            placeholder="1. Authenticate as a standard account...&#10;2. Send GET request with another user's ID..."
            className="mt-1.5 w-full resize-y rounded-[3px] px-3 py-2.5 font-mono text-xs leading-relaxed placeholder:text-[#B6C0CE] placeholder:opacity-100"
            style={fieldStyle}
          />
        </div>

        <div>
          <label htmlFor="disc-impact" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
            Observed Impact (Optional)
          </label>
          <input
            id="disc-impact"
            type="text"
            value={impact}
            onChange={(e) => setImpact(e.target.value)}
            placeholder="Describe what an attacker could read, modify, or disrupt"
            className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-xs placeholder:text-[#B6C0CE] placeholder:opacity-100"
            style={fieldStyle}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="disc-name" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              Researcher Name / Alias
            </label>
            <input
              id="disc-name"
              type="text"
              value={reporterName}
              onChange={(e) => setReporterName(e.target.value)}
              placeholder="Optional"
              className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-xs placeholder:text-[#B6C0CE] placeholder:opacity-100"
              style={fieldStyle}
            />
          </div>

          <div>
            <label htmlFor="disc-email" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              Contact Email *
            </label>
            <input
              id="disc-email"
              type="email"
              required
              value={reporterEmail}
              onChange={(e) => setReporterEmail(e.target.value)}
              placeholder="researcher@domain.com"
              className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 text-xs placeholder:text-[#B6C0CE] placeholder:opacity-100"
              style={fieldStyle}
            />
          </div>

          <div>
            <label htmlFor="disc-pgp" className="block text-xs font-medium" style={{ color: 'var(--vg-band-ink)' }}>
              PGP Fingerprint (Optional)
            </label>
            <input
              id="disc-pgp"
              type="text"
              value={pgpFingerprint}
              onChange={(e) => setPgpFingerprint(e.target.value)}
              placeholder="40-char hex"
              className="mt-1.5 w-full rounded-[3px] px-3 py-2.5 font-mono text-xs placeholder:text-[#B6C0CE] placeholder:opacity-100"
              style={fieldStyle}
            />
          </div>
        </div>

        {error && (
          <div
            className="rounded-md px-3.5 py-2.5 text-xs"
            style={{
              backgroundColor: 'var(--vg-danger-soft-dark)',
              border: '1px solid var(--vg-danger-border-dark)',
              color: 'var(--vg-danger-dark)',
            }}
          >
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-[11px]" style={{ color: 'var(--vg-band-muted)' }}>
            Prepares an email to security@vulgone.com and a downloadable local receipt.
          </span>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[3px] px-5 py-2 text-xs font-semibold disabled:opacity-50 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Submitting...
              </>
            ) : (
              'Prepare Disclosure Email'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
