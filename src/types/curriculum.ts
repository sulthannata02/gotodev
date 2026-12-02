export type LessonDiagramType =
  | "http-cycle"
  | "memory-boxes"
  | "branch-flow"
  | "loop-iterator"
  | "array-table"
  | "function-blackbox"
  | "form-request"
  | "session-state"
  | "pdo-shield"
  | "oop-blueprint"
  | "mvc-flow"
  | "laravel-lifecycle"
  | "eloquent-bridge";

export interface DiagramStep {
  title: string;
  actor: string;
  detail: string;
  snippet?: string;
}

export interface CodeLineAnnotation {
  line: number;
  label: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodingChallenge {
  title: string;
  instruction: string;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  validationMode: "output-contains" | "output-exact" | "rules";
  expectedOutput?: string;
  requiredOutputs?: string[];
  requiredCodePatterns?: { pattern: string; label: string }[];
  forbiddenCodePatterns?: { pattern: string; label: string }[];
}

export interface LaravelBridgeComparison {
  topic: string;
  phpNativeNote: string;
  phpNativeCode: string;
  laravelNote: string;
  laravelCode: string;
  whyLaravelBetter: string;
}

export interface Lesson {
  id: string;
  slug: string;
  phaseSlug: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isLaravelMode?: boolean;
  whyItMatters: string;
  analogy: {
    title: string;
    body: string;
  };
  diagram: {
    type: LessonDiagramType;
    title: string;
    caption: string;
    steps: DiagramStep[];
  };
  coreSections: {
    heading: string;
    paragraphs: string[];
    callout?: {
      kind: "tip" | "pitfall" | "laravel-bridge";
      title: string;
      text: string;
    };
  }[];
  annotatedExample: {
    title: string;
    summary: string;
    code: string;
    annotations: CodeLineAnnotation[];
  };
  sandboxPreset: {
    title: string;
    description: string;
    starterCode: string;
  };
  challenge: CodingChallenge;
  quiz: QuizQuestion[];
  laravelBridge?: LaravelBridgeComparison;
  masteryChecklist: string[];
}

export interface Phase {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  imagePath: string;
  outcome: string;
  prerequisites: string;
  lessons: Lesson[];
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  challengeSolved: boolean;
  quizScore: number;
  quizTotal: number;
  quizPassed: boolean;
  notes: string;
  savedCode?: string;
  updatedAt: string;
}

export interface UserProgressState {
  version: number;
  lastVisitedLessonId?: string;
  lastVisitedPath?: string;
  lessons: Record<string, LessonProgress>;
  streakDays: number;
  lastActiveDate: string;
}
