export const DEMO_SUBMISSIONS = {
  'pos-alg-204-sub-1': {
    id: 'pos-alg-204-sub-1',
    problemCode: 'POS-ALG-204',
    problemTitle: 'Minimum Capacity to Ship Within D Days',
    filename: 'solution.cpp',
    language: 'cpp',
    highlightNote: 'Lines 4–16 under review',
    modificationPrompt:
      'If packages could be split across two days instead of loaded atomically, how would lines 4–15 simplify? State the new time complexity.',
    code: `class Solution {
public:
  int shipWithinDays(vector<int>& weights, int days) {
    int low = *max_element(weights.begin(), weights.end());
    int high = accumulate(weights.begin(), weights.end(), 0);

    while (low < high) {
      int mid = low + (high - low) / 2;
      int needed = 1, current = 0;
      for (int w : weights) {
        if (current + w > mid) { needed++; current = 0; }
        current += w;
      }
      if (needed <= days) high = mid;
      else low = mid + 1;
    }
    return low;
  }
};`,
    questions: [
      {
        id: 'dq-1',
        focus: 'Search Space Monotonicity',
        text: 'Why did you choose binary search over the answer space instead of a linear scan from `low` to `high`, and what invariant guarantees that `high = mid` never skips the optimal capacity?',
      },
      {
        id: 'dq-2',
        focus: 'Edge-Case Reasoning',
        text: 'What happens if `days` equals `weights.length`, or if a single package has the maximum possible weight of 500? Does your initialization handle both safely?',
      },
      {
        id: 'dq-3',
        focus: 'Complexity Analysis',
        text: 'State the exact time and space complexity in terms of `n = weights.length` and `S = sum(weights)`.',
      },
    ],
  },
};

export const EVALUATION_DIMENSIONS = [
  '1. Time & Space Complexity',
  '2. Edge-Case Reasoning',
  '3. Algorithmic Trade-offs',
  '4. Code Readability & Structure',
  '5. Live Modification Accuracy',
];

