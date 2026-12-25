export interface TeamMember {
  id: string;
  name: string;
  role: string;
  discipline: 'Offensive Security' | 'AI & Machine Learning';
  email: string;
  initials: string;
  focus: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'zeeshan',
    name: 'Zeeshan Beg',
    role: 'Security Researcher',
    discipline: 'Offensive Security',
    email: 'zeeshan.beg@vulgone.com',
    initials: 'ZB',
    focus: 'Web & API penetration testing, authentication bypass research, and responsible disclosure coordination.',
  },
  {
    id: 'sahil',
    name: 'Sahil Negi',
    role: 'Security Researcher',
    discipline: 'Offensive Security',
    email: 'sahil.negi@vulgone.com',
    initials: 'SN',
    focus: 'Network infrastructure assessments, cloud exposure mapping, and vulnerability remediation verification.',
  },
  {
    id: 'deepak',
    name: 'Deepak Parkash',
    role: 'Security Researcher',
    discipline: 'Offensive Security',
    email: 'deepak.parkash@vulgone.com',
    initials: 'DP',
    focus: 'Android/mobile security testing, source code auditing, and complex business-logic exploitation.',
  },
  {
    id: 'anurag',
    name: 'Anurag Rajor',
    role: 'AI/ML Engineer',
    discipline: 'AI & Machine Learning',
    email: 'anurag.rajor@vulgone.com',
    initials: 'AR',
    focus: 'LLM security, adversarial robustness testing, secure RAG architectures, computer vision, and data analysis.',
  },
];

export const CONTACT_INFO = {
  generalEmail: 'security@vulgone.com',
  phone: '+91 9068539214',
  phoneHref: 'tel:+919068539214',
  location: 'New Delhi, Delhi, India',
  domain: 'vulgone.com',
};

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
}

export const METHODOLOGY_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Scope & Threat Model',
    summary:
      'Align on target assets, model pipelines, trust boundaries, rules of engagement, and compliance goals before a single probe runs.',
  },
  {
    step: '02',
    title: 'Manual-First Assessment',
    summary:
      'Researchers execute real-world exploitation chains, code reviews, and adversarial AI prompts—zero noisy dump-and-run scans.',
  },
  {
    step: '03',
    title: 'Actionable Remediation',
    summary:
      'Receive concise executive risk context alongside reproducible PoCs, CVSS v3.1 scores, and clear engineering patch steps.',
  },
  {
    step: '04',
    title: 'Retest & Hardening',
    summary:
      'We verify every deployed fix against the original exploit paths and issue a clean post-remediation verification summary.',
  },
];
