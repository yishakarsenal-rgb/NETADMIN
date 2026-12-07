export type ChapterId = 1 | 2 | 3;

export type QuestionType = 'tf' | 'mcq' | 'fill';

export interface NoteTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface NoteCallout {
  variant: 'exam-tip' | 'warning' | 'command' | 'definition';
  title: string;
  body: string;
}

export interface NoteSubgroup {
  heading: string;
  bullets: string[];
}

export interface NoteSection {
  id: string;
  title: string;
  slideRef: string;
  summary: string;
  bullets?: string[];
  subgroups?: NoteSubgroup[];
  tables?: NoteTable[];
  callouts?: NoteCallout[];
}

export interface QuickFact {
  label: string;
  value: string;
  detail?: string;
}

export interface ChapterData {
  id: ChapterId;
  shortTitle: string;
  title: string;
  subtitle: string;
  slideCount: number;
  estimatedMinutes: number;
  accentColor: 'indigo' | 'emerald' | 'amber';
  overview: string;
  objectives: string[];
  quickFacts: QuickFact[];
  sections: NoteSection[];
}

export interface BaseQuestion {
  id: string;
  chapterId: ChapterId;
  type: QuestionType;
  prompt: string;
  explanation: string;
  slideRef: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'tf';
  answer: boolean;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'mcq';
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill';
  displayAnswer: string;
  acceptedAnswers: string[];
  hint?: string;
}

export type QuizQuestion = TrueFalseQuestion | MultipleChoiceQuestion | FillBlankQuestion;

export interface UserAnswer {
  questionId: string;
  isCorrect: boolean;
  selectedBool?: boolean;
  selectedIndex?: number;
  textInput?: string;
  revealed?: boolean;
}

export interface AppProgress {
  answers: Record<string, UserAnswer>;
  bookmarks: string[];
  completedSections: string[];
}
