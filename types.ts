export interface Problem {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface ProblemDetails {
  description: string;
  example: string;
}

export interface CardContent {
  pythonCode: string;
  javaCode: string;
  keyIntuition: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface FlashcardState {
  currentProblemIndex: number;
  isFlipped: boolean;
  isLoading: boolean;
  contentCache: Record<string, CardContent>; // Cache by Problem ID
}

export type Topic = 
  | "Array / String"
  | "Two Pointers"
  | "Sliding Window"
  | "Matrix"
  | "Hashmap"
  | "Intervals"
  | "Stack"
  | "Linked List"
  | "Binary Tree General"
  | "Binary Tree BFS"
  | "Binary Search Tree"
  | "Graph General"
  | "Graph BFS"
  | "Trie"
  | "Backtracking"
  | "Divide & Conquer"
  | "Kadane's Algorithm"
  | "Binary Search"
  | "Heap"
  | "Bit Manipulation"
  | "Math"
  | "1D DP"
  | "Multidimensional DP";

export const ALL_TOPICS: Topic[] = [
  "Array / String", "Two Pointers", "Sliding Window", "Matrix", "Hashmap", "Intervals", 
  "Stack", "Linked List", "Binary Tree General", "Binary Tree BFS", "Binary Search Tree", 
  "Graph General", "Graph BFS", "Trie", "Backtracking", "Divide & Conquer", 
  "Kadane's Algorithm", "Binary Search", "Heap", "Bit Manipulation", "Math", 
  "1D DP", "Multidimensional DP"
];