// Core type definitions for the platform

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type ProgrammingLanguage = 'JAVASCRIPT' | 'PYTHON' | 'JAVA' | 'CPP' | 'C';

export type SubmissionStatus = 
  | 'PENDING'
  | 'ACCEPTED'
  | 'WRONG_ANSWER'
  | 'TIME_LIMIT_EXCEEDED'
  | 'MEMORY_LIMIT_EXCEEDED'
  | 'RUNTIME_ERROR'
  | 'COMPILATION_ERROR';

export type ProgressStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  category: string;
  description: string;
  examples: Example[];
  constraints: string[];
  hints: Hint[];
  testCases: TestCase[];
  solution?: string;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Hint {
  order: number;
  content: string;
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  code: string;
  language: ProgrammingLanguage;
  status: SubmissionStatus;
  runtime?: number;
  memory?: number;
  testsPassed: number;
  totalTests: number;
  createdAt: Date;
}

export interface Progress {
  id: string;
  userId: string;
  problemId: string;
  status: ProgressStatus;
  hintsUsed: number;
  attempts: number;
  completedAt?: Date;
}

export interface UserStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalSubmissions: number;
  acceptanceRate: number;
  streak: number;
  rank: number;
}

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  userImage?: string;
  score: number;
  problemsSolved: number;
  rank: number;
}

export interface BehaviorQuestion {
  id: string;
  category: 'LEADERSHIP' | 'TEAMWORK' | 'CONFLICT' | 'GROWTH';
  question: string;
  tips: string[];
  framework: 'STAR' | 'CAR';
  examples: string[];
}

export interface BigOConcept {
  id: string;
  title: string;
  complexity: string;
  description: string;
  examples: CodeExample[];
  visualizations: Visualization[];
  quiz: QuizQuestion[];
}

export interface CodeExample {
  language: ProgrammingLanguage;
  code: string;
  explanation: string;
}

export interface Visualization {
  type: 'graph' | 'array' | 'tree';
  data: any;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
