// Current project evidence. Local integrations and design objectives are
// distinguished from deployed capabilities or measured savings.

export const PROOF_CARDS = [
  {
    id: 'requirements',
    icon: 'check',
    title: 'Requirements & Acceptance',
    body: 'Reference videos translated into measurable acceptance criteria for AI workflows.',
  },
  {
    id: 'evaluation',
    icon: 'activity',
    title: 'Model Evaluation',
    body: 'Models benchmarked across quality, latency, and cost, with 24 candidate workflows documented.',
  },
  {
    id: 'review',
    icon: 'scale',
    title: 'Human Review',
    body: 'Approval steps built into local video editing integrations to keep decisions reviewable.',
  },
  {
    id: 'traceability',
    icon: 'shield',
    title: 'Traceability',
    body: 'Versioned prompts and experiment records preserve the context behind implementation decisions.',
  },
  {
    id: 'cost',
    icon: 'cost',
    title: 'Cost Controls',
    body: 'Cost controls in local integrations, with token minimization guiding workflow design.',
  },
  {
    id: 'recovery',
    icon: 'refresh',
    title: 'Failure Handling',
    body: 'Response checks, retries, and fallbacks across AI workflows and service integrations.',
  },
];

export const EVIDENCE_TILE = {
  label: 'MOUJA.AI · EVALUATION & INTEGRATION',
  headline: '24',
  subject: 'candidate workflows documented',
  lines: [
    { text: '2 video editing services integrated locally' },
    { text: 'Quality, latency, and cost compared' },
    { text: 'Versioned prompts and approval steps' },
    { text: 'Token minimization is a design objective', marker: true },
  ],
};
