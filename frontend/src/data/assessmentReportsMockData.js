export const EVALUATION_DIMENSIONS = [
  { label: 'Problem Solving', score: 91, display: '91%', barClass: 'bg-[#4F46E5]' },
  { label: 'Algorithms & Complexity', score: 88, display: '88%', barClass: 'bg-[#4F46E5]' },
  { label: 'Data Structures', score: 86, display: '86%', barClass: 'bg-[#4F46E5]' },
  { label: 'Code Quality & Maintainability', score: 84, display: '84%', barClass: 'bg-[#4F46E5]' },
  { label: 'Code Defense & Authorship', score: 89, display: '89%', barClass: 'bg-[#4F46E5]' },
  {
    label: 'Technical Communication',
    score: 58,
    display: '58% · Low Score',
    displayClass: 'text-[#92400E]',
    barClass: 'bg-[#B45309]',
  },
  {
    label: 'System Design',
    score: 0,
    display: 'No evidence collected yet',
    displayClass: 'text-[#52525B]',
    barClass: 'bg-[#E4E4E7]',
  },
];

export const VERIFIED_STRENGTHS = [
  'Consistently derives optimal O(N log N) and O(N log Sum) bounds without hints.',
  'Clear explanation of RAII and pointer ownership in C++ Memory Management defense.',
];

export const PRIORITY_IMPROVEMENTS = [
  'Technical Communication (58%): Structure trade-off answers before diving into code.',
  'System Design (Unavailable): Complete a Distributed Caching interview to generate evidence.',
];

export const ASSESSMENT_HISTORY = [
  {
    id: 'rep-1',
    name: 'C++ Pointer Ownership & RAII',
    category: 'Code Defense',
    date: 'Dec 13, 2026',
    score: '91%',
    status: 'Verified',
    route: '/code-defense/pos-alg-204-sub-1',
  },
  {
    id: 'rep-2',
    name: 'Python Async & FastAPI Architecture',
    category: 'AI Interview',
    date: 'Dec 12, 2026',
    score: '88%',
    status: 'Verified',
    route: '/interview',
  },
  {
    id: 'rep-3',
    name: 'SQL Indexing & Query Optimization',
    category: 'AI Interview',
    date: 'Dec 09, 2026',
    score: '64%',
    status: 'Partially Verified',
    route: '/interview',
  },
  {
    id: 'rep-4',
    name: 'Graph Traversal & Shortest Path',
    category: 'Coding Arena',
    date: 'Dec 08, 2026',
    score: '92%',
    status: 'Verified',
    route: '/arena',
  },
];

