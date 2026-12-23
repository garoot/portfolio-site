// Professional experience is the single source used by the recruiter-facing
// Experience section and, when needed, the optional chronological journey.

export const EXPERIENCE_ITEMS = [
  {
    id: 'mouja',
    title: 'AI Project Manager',
    org: 'Mouja.ai · Independent AI engineering project',
    start: { month: 7, year: 2026 },
    end: null,
    status: 'CURRENT',
    link: 'https://mouja.ai/',
    linkLabel: 'mouja.ai',
    scope:
      'Building AI workflows for merchant research and content production, from requirements through evaluation and local integration.',
    highlights: [
      'Defined acceptance criteria for video edits covering action accuracy, timing, and visual consistency.',
      'Analyzed reference videos and benchmarked models across quality, latency, and cost, documenting 24 candidate workflows.',
      'Integrated two video editing services in a local test environment with approval checkpoints, versioned prompts, and cost controls.',
      'Designed task specific workflows to reduce token usage while preserving the context each task required.',
    ],
    technologies:
      'Requirements · Model evaluation · LLM integration · Human review · Cost controls',
  },
  {
    id: 'learnshift',
    title: 'AI / Software Engineer',
    org: 'LearnShift · Independent community learning project',
    start: { month: 7, year: 2025 },
    end: null,
    status: 'CURRENT',
    scope:
      'Extending HackerGee through free and affordable learning materials with contextual AI tutoring.',
    highlights: [
      'Designed context-aware retrieval workflows using learner progress and course-content state.',
      'Built backend APIs, RAG services, and automated deployments spanning courses, users, playback, and AI tutor workflows.',
    ],
    technologies: 'RAG · REST APIs · Embeddings · LLM workflows · Vercel · Render',
  },
  {
    id: 'ai-engineer',
    title: 'AI Systems Engineer',
    org: 'Human Managed',
    location: 'Remote, Singapore',
    start: { month: 10, year: 2024 },
    end: { month: 1, year: 2025 },
    scope:
      'Translated stakeholder requirements into backend services and AI retrieval workflows.',
    highlights: [
      'Supported AI solution delivery through validation, monitoring, and issue tracking.',
    ],
    technologies: 'AI workflows · RAG · REST APIs · Observability · Traceability',
  },
  {
    id: 'codecamp-ta',
    title: 'Teaching Assistant',
    org: 'CodeCamp',
    location: 'Melbourne, Australia',
    start: { month: 1, year: 2022 },
    end: { month: 12, year: 2022 },
    scope: 'Supported programming instruction in a part-time teaching role.',
    highlights: [],
  },
  {
    id: 'freelance',
    title: 'Independent Software Developer & Technology Consultant',
    org: 'Self employed',
    location: 'Remote',
    start: { month: 5, year: 2019 },
    end: { month: 3, year: 2023 },
    scope:
      'Delivered web development, digital product, and technology consulting engagements for individuals, startups, and businesses.',
    highlights: [
      'Owned delivery from client requirements and technology selection through solution architecture, full-stack implementation, deployment, and support.',
      'Built and operated HackerGee.io, an online learning platform serving 3,500+ registered learners.',
    ],
    technologies:
      'React · Django · Express.js · SQL · REST APIs · Docker · CI/CD',
  },
  {
    id: 'amer-hotel',
    title: 'Purchasing Representative / Digital Sales Support',
    org: 'Amer Alshahrani Hotel',
    location: 'Saudi Arabia',
    start: { month: 12, year: 2018 },
    end: { month: 2, year: 2020 },
    scope:
      'Supported purchasing and customer operations while introducing the company’s first online presence.',
    highlights: [
      'Enabled online inquiries for a previously paper-based business and coordinated customer requests, pricing, availability, and bookings.',
      'Supported purchasing requirements, supplier communication, and quotations.',
    ],
  },
];
