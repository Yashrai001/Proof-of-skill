export const DASHBOARD_USER = {
  firstName: 'Aarav',
  fullName: 'Aarav Mehta',
  email: 'aarav.mehta@iitb.ac.in',
};

export const KPI_STATS = [
  {
    id: 'total-skills',
    label: 'Total Skills',
    value: '24',
    meta: '+4 from resume',
    icon: 'layers',
    iconColor: 'text-[#52525B]',
    metaClass: 'text-[#52525B]',
  },
  {
    id: 'verified-skills',
    label: 'Verified Skills',
    value: '14',
    meta: '+3 this month',
    icon: 'verified',
    iconColor: 'text-[#059669]',
    metaClass: 'text-[#065F46] bg-[#ECFDF5] px-2 py-0.5 rounded-full',
  },
  {
    id: 'skills-to-improve',
    label: 'Skills to Improve',
    value: '6',
    meta: '3 need defense',
    icon: 'trending_up',
    iconColor: 'text-[#B45309]',
    metaClass: 'text-[#92400E] bg-[#FFFBEB] px-2 py-0.5 rounded-full',
  },
  {
    id: 'overall-confidence',
    label: 'Overall Skill Confidence',
    value: '78%',
    meta: '+6.4% vs last wk',
    icon: 'insights',
    iconColor: 'text-[#4F46E5]',
    metaClass: 'text-[#4F46E5]',
  },
];

export const SKILL_DISTRIBUTION = [
  {
    label: 'Verified',
    count: 14,
    percent: 58,
    dotClass: 'bg-[#059669]',
    barClass: 'bg-[#059669]',
  },
  {
    label: 'Partially Verified',
    count: 4,
    percent: 17,
    dotClass: 'bg-[#B45309]',
    barClass: 'bg-[#B45309]',
  },
  {
    label: 'Unverified',
    count: 6,
    percent: 25,
    dotClass: 'bg-[#71717A]',
    barClass: 'bg-[#71717A]',
  },
];

export const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    icon: 'shield',
    iconWrap: 'bg-[#ECFDF5] text-[#065F46]',
    title: 'Passed C++ Memory Management Code Defense',
    meta: '2 hours ago · +12% confidence',
  },
  {
    id: 'act-2',
    icon: 'mic',
    iconWrap: 'bg-[#EEF2FF] text-[#312E81]',
    title: 'Completed AI Technical Interview: Python & FastAPI',
    meta: 'Yesterday · Score 88%',
  },
  {
    id: 'act-3',
    icon: 'description',
    iconWrap: 'bg-[#FFFBEB] text-[#92400E]',
    title: 'Uploaded Aarav_Mehta_2026.pdf for skill extraction',
    meta: 'Dec 10, 2026 · 6 claims need proof',
  },
  {
    id: 'act-4',
    icon: 'code',
    iconWrap: 'bg-[#ECFDF5] text-[#065F46]',
    title: 'Solved Graph Traversal & Shortest Path',
    meta: 'Dec 8, 2026 · 14/14 test cases',
  },
];

export const RECENT_ASSESSMENTS = [
  {
    id: 'asm-1',
    name: 'C++ Pointer Ownership & RAII',
    category: 'Code Defense',
    date: 'Dec 13, 2026',
    score: '91%',
    status: 'Verified',
  },
  {
    id: 'asm-2',
    name: 'Python Async & FastAPI Architecture',
    category: 'AI Interview',
    date: 'Dec 12, 2026',
    score: '88%',
    status: 'Verified',
  },
  {
    id: 'asm-3',
    name: 'SQL Indexing & Query Optimization',
    category: 'AI Interview',
    date: 'Dec 09, 2026',
    score: '64%',
    status: 'Partially Verified',
  },
  {
    id: 'asm-4',
    name: 'Graph Traversal & Shortest Path',
    category: 'Coding Arena',
    date: 'Dec 08, 2026',
    score: '92%',
    status: 'Verified',
  },
];

export const RECOMMENDED_ACTIVITIES = [
  {
    id: 'rec-1',
    icon: 'account_tree',
    badge: 'Needs proof',
    badgeClass: 'text-[#92400E] bg-[#FFFBEB]',
    title: 'Improve your DSA fundamentals',
    description: 'Dynamic programming and tree balancing require verified coding evidence.',
    duration: '25 min',
    cta: 'Start Challenge',
  },
  {
    id: 'rec-2',
    icon: 'shield',
    badge: 'Unverified',
    badgeClass: 'text-[#52525B] bg-[#F4F4F6]',
    title: 'Complete a C++ code-defense challenge',
    description: 'Defend your binary search and template choices against AI follow-ups.',
    duration: '15 min',
    cta: 'Defend Code',
  },
  {
    id: 'rec-3',
    icon: 'mic',
    badge: 'Recommended',
    badgeClass: 'text-[#312E81] bg-[#EEF2FF]',
    title: 'Take a technical interview',
    description: '20-minute intermediate voice session on Operating Systems & concurrency.',
    duration: '20 min',
    cta: 'Configure Session',
  },
  {
    id: 'rec-4',
    icon: 'terminal',
    badge: 'Resume claim',
    badgeClass: 'text-[#92400E] bg-[#FFFBEB]',
    title: 'Verify your Python skills',
    description: 'Back up your Django & pandas resume claims with practical test cases.',
    duration: '15 min',
    cta: 'Verify Python',
  },
];

