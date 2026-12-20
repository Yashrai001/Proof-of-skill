export const INITIAL_JOB_INPUT = {
  title: 'Backend Software Engineer Intern',
  company: 'Stripe',
  description:
    'Looking for a Backend Engineering Intern proficient in Python/C++, REST APIs, PostgreSQL indexing, distributed caching (Redis), and strong algorithmic problem-solving. Experience with Docker and Kubernetes is a plus.',
};

export const SAMPLE_MATCH_RESULT = {
  score: 78,
  summary: 'Strong fit for Stripe · Backend Intern',
  counts: { matched: 5, partial: 2, missing: 2 },
  matching: ['C++ 20 (91%)', 'Algorithms (88%)', 'PostgreSQL', 'REST APIs', 'Python'],
  partial: ['Concurrency (58%)', 'Docker (Unverified)'],
  missing: ['Redis Caching', 'Kubernetes'],
  actions: [
    {
      id: 'act-redis',
      title: 'Complete Distributed Caching (Redis) AI Interview',
      description: 'Closes primary missing backend requirement (+10% match)',
      cta: 'Start Interview',
      variant: 'primary-soft',
    },
    {
      id: 'act-concurrency',
      title: 'Verify Concurrency & Mutexes in Coding Arena',
      description: 'Raises Concurrency confidence from 58% to Verified',
      cta: 'Open Arena',
      variant: 'secondary',
    },
  ],
};

