export const SAMPLE_RESUME_FILE = {
  name: 'Aarav_Mehta_2026.pdf',
  sizeLabel: '412 KB',
  type: 'application/pdf',
};

export const INITIAL_EXTRACTED_RESUME = {
  fullName: 'Aarav Mehta',
  email: 'aarav.mehta@iitb.ac.in',
  phone: '+91 98765 43210',
  education: 'B.Tech Computer Science, IIT Bombay (2022–2026)',
  experience:
    'Software Engineering Intern — Built async REST endpoints using FastAPI and PostgreSQL; improved query latency by 28%.',
  projects:
    'Raft KV Store (C++20) — Implemented leader election, log replication, and crash recovery.',
  certifications: 'AWS Academy Cloud Foundations (2025)',
};

export const EXTRACTED_SKILLS_SAMPLE = [
  { name: 'C++20', category: 'Languages', status: 'Unverified', note: 'Claimed in Raft KV Store project' },
  { name: 'Python', category: 'Languages', status: 'Unverified', note: 'Claimed in Internship experience' },
  { name: 'FastAPI', category: 'Frameworks', status: 'Unverified', note: 'Claimed in Internship experience' },
  { name: 'PostgreSQL', category: 'Databases', status: 'Unverified', note: 'Claimed in Internship experience' },
  { name: 'Docker', category: 'DevOps', status: 'Self-Reported', note: 'Listed in Skills section only' },
  { name: 'System Design', category: 'Concepts', status: 'Self-Reported', note: 'No project evidence attached' },
];

export const IMPROVEMENT_SUGGESTIONS = [
  'Add measurable test coverage or benchmark metrics to the Raft KV Store project bullet.',
  'Attach assessment evidence for Docker and System Design before listing them as core strengths.',
  'Specify PostgreSQL indexing strategies used during the internship to support the latency claim.',
];

