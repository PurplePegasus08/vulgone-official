export type ServiceDomain = 'cybersecurity' | 'ai';

export interface ServiceItem {
  id: string;
  index: string;
  domain: ServiceDomain;
  domainLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  standards: string[];
  deliverables: string[];
  methodology: string[];
  typicalDuration: string;
  estimatorKey: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export const CYBER_VISUAL = import.meta.env.BASE_URL + 'src/assets/images/service_cyber_layers_1798203167667.jpg';
export const AI_VISUAL = import.meta.env.BASE_URL + 'src/assets/images/service_ai_topology_1798203169364.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-pentest',
    index: '01',
    domain: 'cybersecurity',
    domainLabel: 'Cybersecurity',
    title: 'Web Application Penetration Testing',
    shortTitle: 'Web Pentesting',
    summary:
      'Manual-first exploitation testing across authentication flows, business logic, injection paths, and tenant boundaries.',
    description:
      'Automated scanners routinely miss logic flaws and chained vulnerabilities. Our researchers test your web applications from an attacker perspective—mapping every role boundary, session handler, upload pipeline, and third-party integration before providing actionable patches.',
    standards: ['OWASP Top 10', 'OWASP ASVS', 'PTES'],
    deliverables: [
      'Executive risk summary with prioritized exposure matrix',
      'Reproducible proof-of-concept steps and CVSS v3.1 scores',
      'Line-level remediation guidance for engineering teams',
      'Free verification retest after fixes ship',
    ],
    methodology: [
      'Attack-surface mapping across endpoints, auth flows, and user roles',
      'Manual exploitation of IDOR, SSRF, XSS, SQLi, CSRF, and logic abuse',
      'Privilege-escalation chaining across standard and admin accounts',
      'Collaborative triage debrief and patch re-verification',
    ],
    typicalDuration: '1–3 weeks',
    estimatorKey: 'web',
    featured: true,
    image: CYBER_VISUAL,
    imageAlt: 'Layered charcoal steel and frosted glass concentric shields representing defense in depth',
  },
  {
    id: 'api-security',
    index: '02',
    domain: 'cybersecurity',
    domainLabel: 'Cybersecurity',
    title: 'API Security & Penetration Testing',
    shortTitle: 'API Security',
    summary:
      'Deep testing of REST, GraphQL, and gRPC endpoints covering BOLA, token misuse, rate bypass, and schema leakage.',
    description:
      'Modern web, mobile, and AI clients rely heavily on exposed APIs. We dissect authorization claims, JWT/OAuth flows, pagination queries, mass-assignment fields, and internal webhook relays to close data-leakage paths before deployment.',
    standards: ['OWASP API Top 10', 'OAuth 2.1', 'OpenAPI Audit'],
    deliverables: [
      'Endpoint-by-endpoint authorization coverage log',
      'Token handling and session integrity findings',
      'Replayable HTTP request/response evidence packs',
      'Verification retest certificate upon remediation',
    ],
    methodology: [
      'Swagger, GraphQL introspection, and undocumented route discovery',
      'Object-level and function-level authorization matrix verification',
      'JWT signature, key-confusion, and OAuth redirect testing',
      'Injection, batching DoS, and webhook spoofing evaluation',
    ],
    typicalDuration: '1–2 weeks',
    estimatorKey: 'api',
  },
  {
    id: 'mobile-pentest',
    index: '03',
    domain: 'cybersecurity',
    domainLabel: 'Cybersecurity',
    title: 'Android & Mobile Penetration Testing',
    shortTitle: 'Mobile Pentesting',
    summary:
      'Static and dynamic analysis of Android APKs covering insecure storage, TLS pinning, IPC exposure, and backend APIs.',
    description:
      'We reverse-engineer compiled mobile binaries, inspect local databases and keystores, bypass client-side controls at runtime, and audit the companion backend APIs your mobile users rely on every day.',
    standards: ['OWASP MASVS', 'MASTG', 'CWE Mobile'],
    deliverables: [
      'Binary hardening and reverse-engineering assessment',
      'Runtime Frida hooking and keystore inspection notes',
      'Deep-link, intent, and WebView vulnerability analysis',
      'Developer patch checklist and retest validation',
    ],
    methodology: [
      'Decompilation and secret/hardcoded-credential scanning',
      'Local storage, backup, and shared-preference exposure review',
      'Network traffic interception and certificate-pinning analysis',
      'Activity, broadcast receiver, and content-provider fuzzing',
    ],
    typicalDuration: '1–2 weeks',
    estimatorKey: 'mobile',
  },
  {
    id: 'network-pentest',
    index: '04',
    domain: 'cybersecurity',
    domainLabel: 'Cybersecurity',
    title: 'Network & Infrastructure Testing',
    shortTitle: 'Network Pentesting',
    summary:
      'External and internal assessments uncovering exposed services, weak segmentation, misconfigured cloud edges, and lateral paths.',
    description:
      'Beyond application code, misconfigured firewalls, staging ports, and overly permissive cloud IAM roles often yield the fastest entry point. We assess your perimeter and internal segmentation to eliminate silent pivots.',
    standards: ['NIST SP 800-115', 'CIS Benchmarks', 'PTES'],
    deliverables: [
      'External asset and open-service exposure inventory',
      'Lateral movement and credential-hygiene findings',
      'Firewall, DNS, TLS, and cloud IAM hardening steps',
      'Post-remediation verification scan and debrief',
    ],
    methodology: [
      'Passive reconnaissance and shadow-asset enumeration',
      'Service fingerprinting and known-CVE exploit verification',
      'TLS cipher suite, DNS takeover, and ingress rule inspection',
      'Internal segmentation and privilege-path review',
    ],
    typicalDuration: '1–2 weeks',
    estimatorKey: 'network',
  },
  {
    id: 'code-review',
    index: '05',
    domain: 'cybersecurity',
    domainLabel: 'Cybersecurity',
    title: 'Source Code Review & Architecture Audit',
    shortTitle: 'Code Review',
    summary:
      'White-box manual review of critical repositories, cryptographic primitives, dependency chains, and auth middleware.',
    description:
      'Finding architectural flaws directly inside source repositories saves weeks of rework after launch. We audit sensitive backend services, auth libraries, and CI/CD pipelines to harden trust boundaries from the ground up.',
    standards: ['OWASP SAMM', 'CWE Top 25', 'SLSA Basics'],
    deliverables: [
      'Annotated file-and-line finding report',
      'Dependency risk and supply-chain hygiene summary',
      'Cryptography and secrets-management recommendations',
      'Direct pull-request verification support',
    ],
    methodology: [
      'Data-flow tracing from untrusted inputs to sensitive sinks',
      'Authentication, session, and cryptographic primitive review',
      'Race-condition, deserialization, and path-traversal inspection',
      'Build pipeline, secret leakage, and package-pinning audit',
    ],
    typicalDuration: '1–3 weeks',
    estimatorKey: 'code',
  },
  {
    id: 'vuln-assessment',
    index: '06',
    domain: 'cybersecurity',
    domainLabel: 'Cybersecurity',
    title: 'Vulnerability Assessment & Triage',
    shortTitle: 'Vulnerability Assessment',
    summary:
      'Continuous posture scans paired with human validation to eliminate false positives and prioritize real risk.',
    description:
      'Ideal for growing engineering teams preparing for enterprise customer questionnaires or periodic hygiene checks. Every automated signal is manually verified by a researcher before landing in your queue.',
    standards: ['CVSS v3.1', 'CVE / KEV Triage', 'ISO 27001 Support'],
    deliverables: [
      'False-positive-free vulnerability register',
      'Severity-ranked remediation sprint plan',
      'Compliance-ready attestation summary letter',
      'Quarterly re-scan readiness checklist',
    ],
    methodology: [
      'Targeted authenticated and unauthenticated baseline discovery',
      'Manual researcher verification to eliminate noise',
      'Business-impact scoring aligned to real asset sensitivity',
      'Remediation sign-off after priority fixes deploy',
    ],
    typicalDuration: '3–7 days',
    estimatorKey: 'va',
  },
  {
    id: 'llm-security',
    index: '07',
    domain: 'ai',
    domainLabel: 'AI Security',
    title: 'LLM Security & Red Teaming',
    shortTitle: 'LLM Security',
    summary:
      'Adversarial evaluation of language-model apps against prompt injection, jailbreaks, tool abuse, and data exfiltration.',
    description:
      'As AI features move into customer-facing workflows with tool and database access, prompt boundaries become security boundaries. We red-team your prompts, plugins, memory layers, and guardrails to harden model behavior under hostile inputs.',
    standards: ['OWASP LLM Top 10', 'MITRE ATLAS', 'NIST AI RMF'],
    deliverables: [
      'Categorized prompt-injection and jailbreak test suite',
      'Tool-call privilege escalation and SSRF analysis',
      'System-instruction hardening and guardrail blueprint',
      'Regression test pack for future model upgrades',
    ],
    methodology: [
      'Direct and indirect prompt-injection scenario execution',
      'System prompt extraction, persona hijacking, and encoding bypasses',
      'Function-calling and plugin authorization boundary testing',
      'Output-filtering, PII leakage, and hallucination risk review',
    ],
    typicalDuration: '1–3 weeks',
    estimatorKey: 'llm',
    featured: true,
    image: AI_VISUAL,
    imageAlt: 'Frosted polyhedral glass nodes linked by charcoal filaments symbolizing AI security topology',
  },
  {
    id: 'adversarial-robustness',
    index: '08',
    domain: 'ai',
    domainLabel: 'AI Security',
    title: 'Adversarial Robustness Testing',
    shortTitle: 'Adversarial Testing',
    summary:
      'Stress-testing ML classifiers, fraud detectors, and vision models against evasion, poisoning, and distribution shifts.',
    description:
      'Production models often degrade or misfire when exposed to subtle perturbations or curated edge cases. We craft domain-specific adversarial evaluations to measure failure rates and strengthen decision reliability.',
    standards: ['MITRE ATLAS', 'ISO/IEC 42001 Alignment', 'NIST AI RMF'],
    deliverables: [
      'Perturbation sensitivity and evasion benchmark report',
      'Training-data integrity and poisoning exposure review',
      'Edge-case failure dataset for model retraining',
      'Defense-in-depth monitoring threshold recommendations',
    ],
    methodology: [
      'Threat modeling of white-box and black-box attacker capabilities',
      'Input perturbation, boundary probing, and misclassification sweeps',
      'Model-extraction and membership-inference risk evaluation',
      'Post-processing calibration and fallback guardrail validation',
    ],
    typicalDuration: '2–3 weeks',
    estimatorKey: 'adversarial',
  },
  {
    id: 'rag-systems',
    index: '09',
    domain: 'ai',
    domainLabel: 'AI Security',
    title: 'Secure RAG Architectures & Pipelines',
    shortTitle: 'RAG Solutions',
    summary:
      'Design, build, and audit Retrieval-Augmented Generation systems with tenant-isolated vectors and citation grounding.',
    description:
      'Unsecured RAG pipelines can leak cross-tenant documents or execute instructions embedded inside retrieved PDFs. We engineer and audit retrieval pipelines with strict ACL filtering, clean chunking, grounded citations, and injection defense.',
    standards: ['Vector ACL Isolation', 'Citation Grounding', 'OWASP LLM08'],
    deliverables: [
      'End-to-end ingestion, chunking, and retrieval pipeline',
      'Permission-aware vector filtering implementation',
      'Document-poisoning and cross-tenant leakage test results',
      'Latency, recall, and grounding evaluation harness',
    ],
    methodology: [
      'Access-control mapping from source repositories into vector metadata',
      'Sanitization and quarantine checks for ingested external files',
      'Hybrid semantic + keyword retrieval tuning with citation checks',
      'Red-team testing for indirect injection across retrieved chunks',
    ],
    typicalDuration: '2–5 weeks',
    estimatorKey: 'rag',
  },
  {
    id: 'chatbots-guardrails',
    index: '10',
    domain: 'ai',
    domainLabel: 'AI Security',
    title: 'AI Chatbots & Guardrail Engineering',
    shortTitle: 'AI Chatbots',
    summary:
      'Production-ready assistants engineered with deterministic policy checks, safe tool schemas, and full auditability.',
    description:
      'We build responsive support, internal-ops, and security-triage chatbots designed from day one to stay on policy—pairing clear conversation UX with strict schema validation, rate limits, and graceful escalation paths.',
    standards: ['Least-Privilege Tools', 'Policy Gates', 'Schema Validation'],
    deliverables: [
      'Responsive chatbot interface and server-side orchestration',
      'Input/output guardrail rules and fallback routing',
      'Structured tool schemas with strict parameter validation',
      'Evaluation suite covering accuracy and refusal discipline',
    ],
    methodology: [
      'Intent boundary definition and restricted-topic policy design',
      'Isolated backend execution layer for API or knowledge calls',
      'PII scrubbing, rate limiting, and token-budget guardrails',
      'Pre-launch adversarial QA and human-handoff testing',
    ],
    typicalDuration: '2–4 weeks',
    estimatorKey: 'chatbot',
  },
  {
    id: 'computer-vision',
    index: '11',
    domain: 'ai',
    domainLabel: 'AI Security',
    title: 'Computer Vision Systems & Hardening',
    shortTitle: 'Computer Vision',
    summary:
      'Custom detection, OCR, and inspection pipelines hardened against spoofing, patch attacks, and degraded real-world inputs.',
    description:
      'Whether verifying documents, automating visual QA, or monitoring anomalies, we develop computer vision workflows and stress-test them against lighting shifts, adversarial patches, and presentation spoofing.',
    standards: ['Spoof Testing', 'Drift Monitoring', 'Privacy-First Pipelines'],
    deliverables: [
      'Trained and evaluated detection, classification, or OCR pipeline',
      'Precision/recall breakdown across edge-case conditions',
      'Spoofing and adversarial patch resistance assessment',
      'Deployment packaging with inference latency benchmarks',
    ],
    methodology: [
      'Dataset curation, labeling QA, and class-balance analysis',
      'Model selection tuned for target accuracy and hardware budget',
      'Stress-testing under occlusion, compression, and adversarial noise',
      'On-prem or cloud inference integration with monitoring hooks',
    ],
    typicalDuration: '3–6 weeks',
    estimatorKey: 'vision',
  },
  {
    id: 'data-analysis',
    index: '12',
    domain: 'ai',
    domainLabel: 'AI Security',
    title: 'Data Analysis & Anomaly Intelligence',
    shortTitle: 'Data Analysis',
    summary:
      'Structured analytics, security-log correlation, and statistical modeling that turn raw telemetry into clear decisions.',
    description:
      'From high-volume application logs to business metrics and fraud indicators, we clean messy datasets, uncover behavioral anomalies, and deliver repeatable analytical pipelines your team can understand and maintain.',
    standards: ['Reproducible Pipelines', 'Statistical Rigor', 'Data Hygiene'],
    deliverables: [
      'Cleaned, documented analytical datasets and schemas',
      'Anomaly-detection models and threshold calibration',
      'Clear executive visuals and trend briefings',
      'Reproducible notebook or automated job handoff',
    ],
    methodology: [
      'Source audit, deduplication, and integrity validation',
      'Exploratory analysis across security and operational metrics',
      'Baseline modeling and outlier/drift pattern isolation',
      'Stakeholder walkthrough with prioritized operational actions',
    ],
    typicalDuration: '2–4 weeks',
    estimatorKey: 'data',
  },
];
