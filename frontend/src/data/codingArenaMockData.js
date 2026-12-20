export const LANGUAGES = [
  { id: 'cpp', label: 'C++ 20', monacoLang: 'cpp', filename: 'solution.cpp' },
  { id: 'python', label: 'Python 3.12', monacoLang: 'python', filename: 'solution.py' },
  { id: 'java', label: 'Java 21', monacoLang: 'java', filename: 'Solution.java' },
];

export const SAMPLE_PROBLEMS = [
  {
    id: 'pos-alg-204',
    code: 'POS-ALG-204',
    title: '1. Minimum Capacity to Ship Within D Days',
    difficulty: 'Medium',
    topic: 'Sliding Window & Binary Search',
    description:
      'A conveyor belt has packages that must be shipped from one port to another within `days` days. The i-th package has a weight of `weights[i]`. Each day, packages are loaded onto the ship in the exact order given. You may not load more weight than the maximum weight capacity of the ship. Return the least weight capacity that ensures all packages ship within `days` days.',
    examples: [
      {
        input: 'weights = [1,2,3,4,5,6,7,8,9,10], days = 5',
        output: '15',
        explanation: 'Day 1: [1..5], Day 2: [6,7], Day 3: [8], Day 4: [9], Day 5: [10].',
      },
      {
        input: 'weights = [3,2,2,4,1,4], days = 3',
        output: '6',
      },
    ],
    constraints: [
      '1 <= days <= weights.length <= 5 * 10^4',
      '1 <= weights[i] <= 500',
      'Expected Complexity: O(n log(sum(weights)))',
    ],
    starterCode: {
      cpp: `class Solution {\npublic:\n  int shipWithinDays(vector<int>& weights, int days) {\n    // Write your solution here\n    return 0;\n  }\n};`,
      python: `class Solution:\n    def shipWithinDays(self, weights: list[int], days: int) -> int:\n        # Write your solution here\n        return 0\n`,
      java: `class Solution {\n    public int shipWithinDays(int[] weights, int days) {\n        // Write your solution here\n        return 0;\n    }\n}\n`,
    },
  },
  {
    id: 'pos-alg-108',
    code: 'POS-ALG-108',
    title: '2. Two Sum (Hash Map Lookup)',
    difficulty: 'Easy',
    topic: 'Arrays & Hash Tables',
    description:
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume each input has exactly one solution, and you may not use the same element twice.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0, 1]' },
      { input: 'nums = [3,2,4], target = 6', output: '[1, 2]' },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Expected Complexity: O(n) time, O(n) space',
    ],
    starterCode: {
      cpp: `class Solution {\npublic:\n  vector<int> twoSum(vector<int>& nums, int target) {\n    // Write your solution here\n    return {};\n  }\n};`,
      python: `class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write your solution here\n        return []\n`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}\n`,
    },
  },
];

