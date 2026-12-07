// Data structures and algorithms
const dsa = {
  name: 'DSA',
  items: [
    {
      id: 'dsa-complexity',
      kind: 'Concept',
      title: 'Big-O: time and space complexity',
      notes: [
        'Big-O describes how cost grows with input size n, ignoring constants: O(1) constant, O(log n) halving each step (binary search), O(n) one pass, O(n log n) good sorting, O(n²) nested loops over the input, O(2^n) trying every subset.',
        'Space complexity counts extra memory: a hash map of n items is O(n) space; recursion uses stack space equal to its depth.',
        'Rules of thumb: sequential steps add (keep the larger), nested steps multiply, and loops that halve or double give log n. Average vs worst case matters: hash map lookup is O(1) on average but O(n) in the worst case.',
        'Know common costs: array index O(1), array insert at the front O(n), hash map get/set O(1) average, sorting O(n log n), heap push/pop O(log n).',
        'In the interview, state both time and space for each approach, and explain the trade-off you chose, e.g. "O(n) time using O(n) extra space for the map, instead of O(n²) with no extra space".',
      ],
    },
    {
      id: 'dsa-core-structures',
      kind: 'Concept',
      title: 'Core data structures',
      notes: [
        'Array: contiguous, O(1) index access, O(n) insert or delete in the middle. Hash map / set: O(1) average lookup by key; the default tool for counting, de-duplicating and "have I seen this?".',
        'Stack (last in, first out): undo, matching brackets, DFS, monotonic stack problems. Queue (first in, first out): BFS, scheduling. Deque supports both ends (sliding window maximum).',
        'Linked list: O(1) insert and delete given a node, O(n) access; classic problems use slow/fast pointers (find the middle, detect a cycle) and in-place reversal.',
        'Trees: a binary search tree keeps order (in-order traversal gives sorted output), balanced versions give O(log n) operations. Know traversals: pre-, in-, post-order and level order. Tries store strings by prefix (autocomplete).',
        'Heap (priority queue): get the min or max in O(1), insert and remove in O(log n); used for top-K and merging sorted lists. Graphs: adjacency lists, directed or undirected, weighted or not.',
      ],
    },
    {
      id: 'dsa-patterns',
      kind: 'Concept',
      title: 'Common patterns',
      notes: [
        'Two pointers: on sorted arrays or from both ends (pair sum, removing duplicates, reversing, container with most water).',
        'Sliding window: a range that grows and shrinks over an array or string for "longest/shortest substring or subarray with a condition", often with a hash map of counts.',
        'Binary search: on sorted data, and also on the answer itself ("smallest capacity that works") when you can test a candidate quickly. Watch the boundaries and the loop condition.',
        'BFS and DFS: BFS with a queue for shortest paths in unweighted graphs and level-by-level work; DFS with recursion or a stack for connected components, cycle detection, topological sort. Mark nodes visited.',
        'Recursion and backtracking: build candidates step by step and undo the choice (permutations, subsets, N-Queens). Others worth knowing: prefix sums, intervals (sort then merge), top-K with a heap, union-find.',
      ],
    },
    {
      id: 'dsa-dynamic-programming',
      kind: 'Concept',
      title: 'Dynamic programming',
      notes: [
        'DP fits when a problem has overlapping subproblems (the same smaller question is asked many times) and optimal substructure (the best answer is built from best answers to smaller ones). Signals: "count the ways", "minimum or maximum", "is it possible", over a sequence or grid.',
        'Steps: define the state (what dp[i] or dp[i][j] means), write the transition (how it is built from smaller states), set base cases, and decide the order of computation and the final answer.',
        'Memoisation (top-down): write the recursion and cache results. Tabulation (bottom-up): fill a table in order without recursion. Same complexity; tabulation avoids deep recursion and often allows reducing space to one or two rows.',
        'Classics: climbing stairs and Fibonacci, house robber, coin change, longest increasing subsequence, longest common subsequence, edit distance, 0/1 knapsack, unique paths in a grid.',
      ],
    },
    {
      id: 'dsa-interview-approach',
      kind: 'Question',
      title: 'How to approach a coding interview',
      notes: [
        'Clarify first: inputs, outputs, constraints (size of n, value ranges, negatives, duplicates, empty input, sorted or not). Restate the problem and walk through one example.',
        'Say a brute-force solution and its complexity before optimising. It shows you can solve it, and it gives you something to improve.',
        'Optimise by naming the bottleneck and a pattern that removes it: a repeated search becomes a hash map, nested loops on sorted data become two pointers, repeated subproblems become DP.',
        'Talk while you code, use clear names, and write small helper functions. Interviewers judge communication as much as the final code.',
        'Test it aloud: run through your example, then the edge cases (empty, one element, all equal, very large). State the final time and space complexity.',
      ],
    },
  ],
}

export default dsa
