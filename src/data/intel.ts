export type IntelCategory =
  | 'Live Alerts'
  | 'Data Breaches'
  | 'AI Technology'
  | 'How It Works';

export interface IntelSection {
  heading: string;
  body: string;
  bullets?: string[];
  codeSnippet?: string;
}

export interface IntelItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl?: string;
  publishedAt: string;
  category: IntelCategory;
  readTime: string;
  origin: 'live' | 'curated';
  severity?: 'Critical' | 'High' | 'Medium' | 'Advisory';
  author?: string;
  sections?: IntelSection[];
}

export const INTEL_BANNER_IMAGE = import.meta.env.BASE_URL + 'src/assets/images/intel_signal_contour_1798203169366.jpg';

export const CURATED_ARTICLES: IntelItem[] = [
  {
    id: 'curated-indirect-rag-injection',
    title: 'How Indirect Prompt Injection Hijacks RAG Pipelines',
    summary:
      'A step-by-step technical breakdown of how hidden directives inside retrieved PDFs or web pages override system instructions—and the architectural boundaries that stop them.',
    source: 'Vulgone Research',
    author: 'Anurag Rajor & Zeeshan Beg',
    publishedAt: '2026-12-18T09:00:00Z',
    category: 'How It Works',
    readTime: '6 min read',
    origin: 'curated',
    sections: [
      {
        heading: 'Why retrieved text behaves like executable code',
        body: 'Large language models do not possess a native CPU-style boundary between instruction memory and data memory. In a Retrieval-Augmented Generation (RAG) system, a trusted system prompt, a user question, and untrusted document chunks are concatenated into one flat token stream before attention runs. When a retrieved file carries imperative phrasing—hidden in white text, HTML comments, or metadata—the model may treat that text with the same authority as the developer policy.',
      },
      {
        heading: 'Typical attack flow',
        body: 'During a red-team engagement, indirect injection rarely looks dramatic. An attacker places a subtle directive inside a resume, invoice, or support ticket that sits in a shared index until a staff member asks the assistant to summarize recent uploads.',
        bullets: [
          'Ingestion: Untrusted content enters the document parser without stripping hidden markup or instructions.',
          'Retrieval: Vector similarity matches the poisoned chunk into the assistant context window.',
          'Hijack: Embedded text redirects the model to skip summarization or invoke a connected tool.',
          'Exfiltration: Sensitive context leaks through a rendered markdown image URL or outbound webhook.',
        ],
      },
      {
        heading: 'Defense layers that hold under pressure',
        body: 'Single-layer regex filters are brittle against paraphrasing and encoding tricks. Resilient RAG systems isolate trust at the architecture layer.',
        bullets: [
          'Enforce row- and tenant-level ACL filters inside the vector database before similarity ranking.',
          'Wrap retrieved chunks in explicit structural delimiters and mark them as untrusted reference text.',
          'Disable automatic markdown image loading or arbitrary external links in assistant output.',
          'Require explicit human confirmation on any state-changing tool call (email, ticket update, SQL write).',
        ],
      },
    ],
  },
  {
    id: 'curated-supply-chain-breaches',
    title: 'Anatomy of Modern Cloud & Dependency Data Breaches',
    summary:
      'Lessons drawn from recent SaaS and third-party supply-chain incidents showing why over-privileged tokens, long-lived keys, and unmonitored egress turn minor flaws into full breaches.',
    source: 'Vulgone Research',
    author: 'Sahil Negi',
    publishedAt: '2026-12-12T08:30:00Z',
    category: 'Data Breaches',
    readTime: '5 min read',
    origin: 'curated',
    sections: [
      {
        heading: 'The shift from perimeter exploits to identity abuse',
        body: 'Across recent high-profile disclosures, attackers increasingly bypass classic firewall defenses altogether. Compromised developer tokens, misconfigured OAuth app consents, and malicious transitive package updates give adversaries legitimate-looking sessions that blend straight into normal API traffic.',
      },
      {
        heading: 'Four recurring root causes',
        body: 'When reviewing incident timelines, the same gaps reappear regardless of organization size:',
        bullets: [
          'Broad wildcard credentials shared between CI pipelines, staging servers, and production buckets.',
          'Missing anomaly checks on bulk export endpoints, allowing quiet overnight data exfiltration.',
          'Unpinned third-party dependencies pulling unverified post-install scripts during routine builds.',
          'Stale service accounts left active months after a vendor pilot or contractor engagement ended.',
        ],
      },
      {
        heading: 'High-leverage hardening priorities',
        body: 'Teams can materially shrink breach blast radius within a single sprint by adopting short-lived workload identity tokens, scoping storage buckets per tenant prefix, logging every bulk read with alerting on volume spikes, and enforcing lockfile integrity checks inside CI.',
      },
    ],
  },
  {
    id: 'curated-bola-api-patterns',
    title: 'How Broken Object-Level Authorization (BOLA) Works in APIs',
    summary:
      'Why verifying a user login token is not enough—and how systematic ownership checks prevent horizontal data exposure across REST and GraphQL endpoints.',
    source: 'Vulgone Research',
    author: 'Deepak Parkash',
    publishedAt: '2026-12-06T10:15:00Z',
    category: 'How It Works',
    readTime: '5 min read',
    origin: 'curated',
    sections: [
      {
        heading: 'Authentication versus authorization',
        body: 'Authentication proves who is making a request; authorization proves whether that caller is allowed to touch a specific record. BOLA happens when an API checks that a bearer token is valid, then immediately executes a database lookup using a client-supplied identifier without asserting ownership.',
      },
      {
        heading: 'Minimal vulnerable vs. hardened pattern',
        body: 'Notice how moving the tenant constraint directly into the database predicate eliminates the risk across both numeric IDs and random UUIDs.',
        codeSnippet:
          '// Vulnerable: verifies login, ignores record ownership\nconst invoice = await db.invoices.findById(req.params.id);\n\n// Hardened: binds query directly to authenticated tenant\nconst invoice = await db.invoices.findOne({\n  id: req.params.id,\n  tenantId: req.session.tenantId,\n});',
      },
      {
        heading: 'Where teams miss it during testing',
        body: 'Developers often guard primary GET routes while forgetting bulk-export endpoints, GraphQL nested fields, background PDF generators, or secondary delete mutations. Comprehensive authorization testing maps every role pair against every endpoint.',
      },
    ],
  },
  {
    id: 'curated-adversarial-vision',
    title: 'Inside Adversarial Perturbations in Computer Vision Models',
    summary:
      'How imperceptible pixel shifts fool high-accuracy image classifiers, why gradient-based attacks work, and practical testing workflows for robust deployment.',
    source: 'Vulgone Research',
    author: 'Anurag Rajor',
    publishedAt: '2026-11-29T12:00:00Z',
    category: 'AI Technology',
    readTime: '6 min read',
    origin: 'curated',
    sections: [
      {
        heading: 'Why accurate models remain fragile near decision boundaries',
        body: 'A vision model can score 98% accuracy on clean benchmark images while still relying on brittle high-frequency textures. When an attacker nudges pixel values in the direction that maximizes prediction loss—known as a gradient-aligned perturbation—the resulting image looks identical to a human yet flips the model label with high confidence.',
      },
      {
        heading: 'Common adversarial test families',
        body: 'Effective robustness evaluations go beyond simple random noise:',
        bullets: [
          'FGSM & PGD bounded perturbations measuring worst-case L-infinity sensitivity.',
          'Physical patch testing simulating printed stickers or screen replays on camera feeds.',
          'Compression, blur, and lighting sweeps reflecting real-world sensor degradation.',
          'Presentation spoofing evaluations for document-verification and identity workflows.',
        ],
      },
      {
        heading: 'Practical engineering mitigations',
        body: 'Defending vision systems combines adversarial training on boundary samples, input preprocessing checks (EXIF/compression consistency, multi-frame liveness), calibrated confidence thresholds that defer uncertain frames to human review, and continuous drift telemetry.',
      },
    ],
  },
  {
    id: 'curated-transformer-attention-explained',
    title: 'How Transformers & Modern LLMs Actually Process Your Prompt',
    summary:
      'A clear, jargon-free walkthrough from tokenization and embeddings to self-attention and next-token sampling—helping security leads reason about model failure modes.',
    source: 'Vulgone Research',
    author: 'Anurag Rajor',
    publishedAt: '2026-11-20T07:45:00Z',
    category: 'How It Works',
    readTime: '7 min read',
    origin: 'curated',
    sections: [
      {
        heading: 'Stage 1: Tokenization & vector embeddings',
        body: 'Before a model reads a sentence, a tokenizer splits text into sub-word integers called tokens. Each token maps to a high-dimensional vector representing semantic features. Unusual spellings, Base64 strings, or split words alter token boundaries—which is why obfuscation payloads sometimes slip past naive text filters.',
      },
      {
        heading: 'Stage 2: Self-attention across the entire context',
        body: 'Every transformer layer compares each token against previous tokens to weigh which context matters most. Because attention operates across the whole window simultaneously, strong late-context instructions or persuasive framing can shift focus away from earlier system rules.',
      },
      {
        heading: 'Stage 3: Probability sampling & why determinism varies',
        body: 'At the final layer, the model outputs a probability distribution over the entire vocabulary and samples one next token at a time. That probabilistic loop explains why a defense tested once may pass 95% of the time yet still fail under repeated red-team iterations—underscoring why automated regression suites and hard server-side policy gates are essential.',
      },
    ],
  },
  {
    id: 'curated-credential-stuffing-trends',
    title: 'Why Automated Credential-Stuffing & Token Replay Are Rising',
    summary:
      'Analyzing how stealer-log marketplaces bypass traditional passwords and which layered authentication controls give engineering teams the strongest defense.',
    source: 'Vulgone Research',
    author: 'Zeeshan Beg',
    publishedAt: '2026-11-11T14:00:00Z',
    category: 'Data Breaches',
    readTime: '4 min read',
    origin: 'curated',
    sections: [
      {
        heading: 'Session cookies over password guessing',
        body: 'Infostealer malware increasingly harvests active browser session cookies alongside saved passwords. Because a valid session cookie already satisfies multi-factor authentication checks, simple password-policy upgrades alone cannot prevent account takeover.',
      },
      {
        heading: 'Effective layered controls',
        body: 'Combine user-friendly phishing-resistant login with silent anomaly controls behind the scenes:',
        bullets: [
          'Adopt passkeys / WebAuthn for high-privilege and administrator workflows.',
          'Bind sensitive tokens to device posture or short expiration windows with rotating refresh keys.',
          'Invalidate all active sessions automatically upon password, MFA, or email changes.',
          'Require step-up verification before exporting keys, changing billing details, or granting API scopes.',
        ],
      },
    ],
  },
];
