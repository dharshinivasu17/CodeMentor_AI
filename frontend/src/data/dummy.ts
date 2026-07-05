import {
  Code2,
  MessagesSquare,
  Bug,
  GraduationCap,
  Map as MapIcon,
  Trophy,
  History as HistoryIcon,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";

export const LANGUAGES = ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL", "Go", "Rust"] as const;

export const NAV_ITEMS = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/mentor", label: "AI Mentor", icon: Code2 },
  { to: "/app/chat", label: "AI Chat", icon: MessagesSquare },
  { to: "/app/debug", label: "Debug Assistant", icon: Bug },
  { to: "/app/interview", label: "Interview Prep", icon: GraduationCap },
  { to: "/app/roadmap", label: "Learning Roadmap", icon: MapIcon },
  { to: "/app/progress", label: "Progress", icon: Trophy },
  { to: "/app/history", label: "History", icon: HistoryIcon },
  { to: "/app/admin", label: "Admin", icon: Sparkles },
] as const;

export const WEEKLY_ACTIVITY = [
  { day: "Mon", hours: 2.4, problems: 4 },
  { day: "Tue", hours: 3.1, problems: 6 },
  { day: "Wed", hours: 1.8, problems: 3 },
  { day: "Thu", hours: 4.2, problems: 8 },
  { day: "Fri", hours: 3.6, problems: 7 },
  { day: "Sat", hours: 5.1, problems: 11 },
  { day: "Sun", hours: 2.9, problems: 5 },
];

export const MONTHLY_PROGRESS = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  reviews: Math.round(20 + Math.random() * 80),
  accuracy: Math.round(70 + Math.random() * 25),
}));

export const LANGUAGE_USAGE = [
  { name: "Python", value: 38 },
  { name: "TypeScript", value: 27 },
  { name: "Java", value: 16 },
  { name: "C++", value: 12 },
  { name: "SQL", value: 7 },
];

export const RECENT_ACTIVITIES = [
  { id: 1, title: "Reviewed binary_search.py", type: "review", time: "2m ago", score: 92 },
  { id: 2, title: "Debugged NullPointerException in UserService.java", type: "debug", time: "1h ago", score: 88 },
  { id: 3, title: "Completed 'Two Sum' interview question", type: "interview", time: "3h ago", score: 95 },
  { id: 4, title: "Optimized LinkedList traversal in list.ts", type: "optimize", time: "Yesterday", score: 90 },
  { id: 5, title: "Explained Big-O of merge sort", type: "explain", time: "Yesterday", score: 100 },
];

export const RECENT_FILES = [
  { name: "binary_search.py", lang: "Python", updated: "2m ago" },
  { name: "UserService.java", lang: "Java", updated: "1h ago" },
  { name: "graph.ts", lang: "TypeScript", updated: "3h ago" },
  { name: "queries.sql", lang: "SQL", updated: "Yesterday" },
];

export const LEARNING_GOALS = [
  { title: "Master Dynamic Programming", progress: 62 },
  { title: "Complete System Design Basics", progress: 40 },
  { title: "Grind 30 Graph Problems", progress: 73 },
  { title: "Finish SQL Advanced Track", progress: 28 },
];

export const NOTIFICATIONS = [
  { id: 1, title: "Your weekly report is ready", time: "5m ago" },
  { id: 2, title: "New DP practice set added", time: "1h ago" },
  { id: 3, title: "You unlocked the 'Streak x30' badge", time: "Yesterday" },
];

export const CHAT_HISTORY = [
  { id: "c1", title: "Explain closures in JavaScript", updated: "2m ago" },
  { id: "c2", title: "How to prep for Google interviews", updated: "1h ago" },
  { id: "c3", title: "Debug segfault in linked list", updated: "Yesterday" },
  { id: "c4", title: "System design: URL shortener", updated: "2d ago" },
];

export const SUGGESTED_PROMPTS = [
  "Explain the difference between BFS and DFS with code examples.",
  "Give me a 30-day roadmap to crack FAANG interviews.",
  "Review this Python function for edge cases and complexity.",
  "How do I optimize this SQL query with a large JOIN?",
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    company: "Google",
    topic: "Arrays",
    difficulty: "Medium",
    title: "Two Sum",
    prompt: "Given an array of integers, return indices of the two numbers such that they add up to a specific target.",
    complexity: "O(n) time, O(n) space",
  },
  {
    id: 2,
    company: "Meta",
    topic: "Trees",
    difficulty: "Hard",
    title: "Serialize and Deserialize Binary Tree",
    prompt: "Design an algorithm to serialize and deserialize a binary tree.",
    complexity: "O(n) time, O(n) space",
  },
  {
    id: 3,
    company: "Amazon",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    title: "Longest Palindromic Substring",
    prompt: "Given a string s, return the longest palindromic substring in s.",
    complexity: "O(n²) time, O(1) space",
  },
  {
    id: 4,
    company: "Netflix",
    topic: "System Design",
    difficulty: "Hard",
    title: "Design a Video Streaming Service",
    prompt: "Design the backend for a large scale video streaming platform.",
    complexity: "Discussion based",
  },
];

export const HISTORY_ITEMS = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  title: [
    "Review of merge_sort.py",
    "Chat: Explain event loop",
    "Debug: Segfault in linked list",
    "Interview: Two Sum",
    "Roadmap: Week 3 completed",
  ][i % 5],
  type: ["review", "chat", "debug", "interview", "roadmap"][i % 5],
  date: `Nov ${((i * 3) % 28) + 1}, 2025`,
  language: ["Python", "JavaScript", "C++", "Java", "SQL"][i % 5],
}));

export const ADMIN_USERS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: ["Alex Kim", "Priya Shah", "Diego Lopez", "Mei Chen", "Sam Patel", "Nora Ali", "Yuki Tanaka", "Liam OBrien"][i],
  email: `user${i + 1}@codepilot.ai`,
  plan: ["Pro", "Free", "Pro", "Team", "Free", "Pro", "Team", "Free"][i],
  reviews: Math.round(40 + Math.random() * 200),
  joined: `2025-${String(((i * 2) % 12) + 1).padStart(2, "0")}-14`,
}));

export const SAMPLE_CODE: Record<string, string> = {
  Python: `def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        diff = target - n\n        if diff in seen:\n            return [seen[diff], i]\n        seen[n] = i\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))\n`,
  JavaScript: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (seen.has(diff)) return [seen.get(diff), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));\n`,
  TypeScript: `function twoSum(nums: number[], target: number): number[] {\n  const seen = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (seen.has(diff)) return [seen.get(diff)!, i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n`,
  Java: `class Solution {\n  public int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> seen = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n      int diff = target - nums[i];\n      if (seen.containsKey(diff)) return new int[] { seen.get(diff), i };\n      seen.put(nums[i], i);\n    }\n    return new int[0];\n  }\n}\n`,
  "C++": `#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n  unordered_map<int,int> seen;\n  for (int i = 0; i < nums.size(); i++) {\n    int diff = target - nums[i];\n    if (seen.count(diff)) return { seen[diff], i };\n    seen[nums[i]] = i;\n  }\n  return {};\n}\n`,
  SQL: `SELECT u.id, u.name, COUNT(o.id) AS orders\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE u.created_at > NOW() - INTERVAL '30 days'\nGROUP BY u.id, u.name\nORDER BY orders DESC\nLIMIT 20;\n`,
  Go: `package main\n\nimport "fmt"\n\nfunc twoSum(nums []int, target int) []int {\n  seen := map[int]int{}\n  for i, n := range nums {\n    if j, ok := seen[target-n]; ok { return []int{j, i} }\n    seen[n] = i\n  }\n  return nil\n}\n\nfunc main() { fmt.Println(twoSum([]int{2,7,11,15}, 9)) }\n`,
  Rust: `fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {\n  use std::collections::HashMap;\n  let mut seen = HashMap::new();\n  for (i, &n) in nums.iter().enumerate() {\n    if let Some(&j) = seen.get(&(target - n)) { return vec![j as i32, i as i32]; }\n    seen.insert(n, i);\n  }\n  vec![]\n}\n`,
};

export const MOCK_AI_REVIEW = `## Review Summary

**Overall Score:** 92 / 100 ✅

### Strengths
- Clean hash-map based lookup for O(n) time.
- Good variable naming and readability.
- Handles the "no solution" case explicitly.

### Suggestions
- Add type hints or generics for stronger contracts.
- Consider input validation (empty array, non-integer values).
- Add unit tests for edge cases: duplicates, negatives, single element.

### Complexity
- **Time:** O(n) — single pass over the input.
- **Space:** O(n) — hash map stores seen values.

### Suggested Refactor
\`\`\`python
from typing import List

def two_sum(nums: List[int], target: int) -> List[int]:
    seen: dict[int, int] = {}
    for i, n in enumerate(nums):
        if (diff := target - n) in seen:
            return [seen[diff], i]
        seen[n] = i
    return []
\`\`\`
`;

export const ROADMAP_WEEKS = [
  {
    week: "Week 1",
    title: "Foundations & Arrays",
    tasks: [
      { title: "Arrays & Strings basics", done: true },
      { title: "Two Pointers pattern", done: true },
      { title: "Sliding Window", done: false },
      { title: "Solve 10 easy problems", done: false },
    ],
  },
  {
    week: "Week 2",
    title: "Hashing & Linked Lists",
    tasks: [
      { title: "Hash Maps deep-dive", done: false },
      { title: "Linked List operations", done: false },
      { title: "Fast & slow pointers", done: false },
    ],
  },
  {
    week: "Week 3",
    title: "Trees & Graphs",
    tasks: [
      { title: "Binary Trees & Traversals", done: false },
      { title: "BFS / DFS", done: false },
      { title: "Union-Find", done: false },
    ],
  },
  {
    week: "Week 4",
    title: "DP & System Design",
    tasks: [
      { title: "1-D DP patterns", done: false },
      { title: "2-D DP patterns", done: false },
      { title: "System design primer", done: false },
    ],
  },
];

export const BADGES = [
  { name: "Streak x30", desc: "30-day coding streak", color: "warning" },
  { name: "Reviewer Pro", desc: "100 code reviews", color: "brand" },
  { name: "Debug Hero", desc: "50 bugs squashed", color: "success" },
  { name: "DSA Master", desc: "200 DSA problems", color: "brand-2" },
];

export const HEATMAP = Array.from({ length: 7 * 20 }, () => Math.floor(Math.random() * 5));