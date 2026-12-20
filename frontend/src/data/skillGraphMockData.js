export const STATUS_COLORS = {
  Verified: { border: '#059669', bg: '#ECFDF5', text: '#065F46' },
  'Partially Verified': { border: '#B45309', bg: '#FFFBEB', text: '#92400E' },
  Unverified: { border: '#71717A', bg: '#F4F4F6', text: '#52525B' },
  'Self-Reported': { border: '#A1A1AA', bg: '#FAFAFC', text: '#52525B' },
  Missing: { border: '#DC2626', bg: '#FEF2F2', text: '#991B1B' },
};

export const INITIAL_SKILL_NODES = [
  {
    id: 'cpp',
    type: 'skillNode',
    position: { x: 40, y: 40 },
    data: {
      label: 'C++20',
      category: 'Languages',
      status: 'Verified',
      score: 91,
      description: 'Modern C++ memory management, RAII, smart pointers, and concurrency.',
      evidence: 'Code Defense #4 (91%) · Coding Arena (14/14 passed)',
    },
  },
  {
    id: 'dsa',
    type: 'skillNode',
    position: { x: 300, y: 40 },
    data: {
      label: 'Data Structures & Algorithms',
      category: 'Core CS',
      status: 'Verified',
      score: 88,
      description: 'Graphs, shortest path, trees, and dynamic programming.',
      evidence: 'Coding Arena — Graph Traversal (92%)',
    },
  },
  {
    id: 'python',
    type: 'skillNode',
    position: { x: 40, y: 190 },
    data: {
      label: 'Python',
      category: 'Languages',
      status: 'Verified',
      score: 88,
      description: 'Asyncio, FastAPI, backend services, and scripting.',
      evidence: 'AI Technical Interview (88%)',
    },
  },
  {
    id: 'fastapi',
    type: 'skillNode',
    position: { x: 300, y: 190 },
    data: {
      label: 'FastAPI',
      category: 'Frameworks',
      status: 'Partially Verified',
      score: 68,
      description: 'REST API design, dependency injection, and Pydantic validation.',
      evidence: 'AI Technical Interview (partial coverage)',
    },
  },
  {
    id: 'sql',
    type: 'skillNode',
    position: { x: 560, y: 190 },
    data: {
      label: 'PostgreSQL / SQL',
      category: 'Databases',
      status: 'Partially Verified',
      score: 64,
      description: 'Indexing, query optimization, and relational schema design.',
      evidence: 'AI Interview — SQL Indexing (64%)',
    },
  },
  {
    id: 'docker',
    type: 'skillNode',
    position: { x: 40, y: 340 },
    data: {
      label: 'Docker',
      category: 'DevOps',
      status: 'Unverified',
      score: 0,
      description: 'Extracted from resume. No assessment evidence recorded yet.',
      evidence: 'No evidence recorded yet',
    },
  },
  {
    id: 'system-design',
    type: 'skillNode',
    position: { x: 300, y: 340 },
    data: {
      label: 'System Design',
      category: 'Architecture',
      status: 'Self-Reported',
      score: 0,
      description: 'Manually listed by candidate without linked project or assessment proof.',
      evidence: 'Self-reported claim only',
    },
  },
  {
    id: 'redis',
    type: 'skillNode',
    position: { x: 560, y: 340 },
    data: {
      label: 'Redis Caching',
      category: 'Distributed Systems',
      status: 'Missing',
      score: 0,
      description: 'Required by target Backend Engineer Intern JD but absent from profile.',
      evidence: 'Missing requirement',
    },
  },
];

export const INITIAL_SKILL_EDGES = [
  { id: 'e-cpp-dsa', source: 'cpp', target: 'dsa', style: { stroke: '#059669', strokeWidth: 1.5 } },
  { id: 'e-python-fastapi', source: 'python', target: 'fastapi', style: { stroke: '#B45309', strokeWidth: 1.5 } },
  { id: 'e-fastapi-sql', source: 'fastapi', target: 'sql', style: { stroke: '#B45309', strokeWidth: 1.5 } },
  { id: 'e-docker-sys', source: 'docker', target: 'system-design', style: { stroke: '#A1A1AA', strokeWidth: 1.5, strokeDasharray: '4 4' } },
  { id: 'e-sys-redis', source: 'system-design', target: 'redis', style: { stroke: '#DC2626', strokeWidth: 1.5, strokeDasharray: '4 4' } },
  { id: 'e-dsa-sys', source: 'dsa', target: 'system-design', style: { stroke: '#D4D4D8', strokeWidth: 1.5 } },
];

