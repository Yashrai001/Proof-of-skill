export const RESUME_PROFILE_HEADER = {
  fullName: 'Aarav Mehta',
  subtitle:
    'B.Tech Computer Science · IIT Bombay (2026) · aarav.mehta@iitb.ac.in · github.com/aaravmehta',
};

export const INITIAL_STUDIO_ITEMS = [
  {
    id: 'item-1',
    title: 'Backend Intern · FinStack',
    originalBadge: 'User Provided',
    originalBadgeClass: 'bg-[#EEF2FF] text-[#312E81]',
    originalText: 'Worked on backend APIs and improved database performance.',
    strikethroughOriginal: true,
    suggestionBadge: 'Requires Proof',
    suggestionBadgeClass: 'bg-[#FFFBEB] text-[#92400E]',
    suggestedText:
      'Indexed PostgreSQL query paths and refactored REST endpoints, reducing p95 latency (verify exact % in interview).',
    isUnsupported: false,
    decision: 'pending', // 'pending' | 'accepted' | 'rejected' | 'removed'
  },
  {
    id: 'item-2',
    title: 'Systems Project · Memory Allocator',
    originalBadge: 'User Provided',
    originalBadgeClass: 'bg-[#EEF2FF] text-[#312E81]',
    originalText: 'Built a custom memory allocator in C++ for faster allocations.',
    strikethroughOriginal: false,
    suggestionBadge: 'Sample Evidence Note',
    suggestionBadgeClass: 'bg-[#ECFDF5] text-[#065F46]',
    suggestedText:
      'Implemented a thread-safe C++20 slab & RAII memory allocator with explicit free-list coalescing (demo reference: 91%).',
    isUnsupported: false,
    decision: 'pending',
  },
  {
    id: 'item-3',
    title: 'Distributed Systems Claim',
    originalBadge: 'Unsupported',
    originalBadgeClass: 'bg-[#FEF2F2] text-[#991B1B]',
    originalText: 'Designed fault-tolerant Raft consensus cluster for 100k RPS workloads.',
    strikethroughOriginal: false,
    suggestionBadge: 'Unsupported',
    suggestionBadgeClass: 'bg-[#FEF2F2] text-[#991B1B]',
    suggestedText:
      'No verified assessment or GitHub evidence found for Raft consensus. Recommended: remove claim or complete System Design assessment.',
    isUnsupported: true,
    decision: 'pending',
  },
];

