import type { AppProgress, FillBlankQuestion } from '../types';

const PROGRESS_KEY = 'netadmin_midterm_progress_v1';
const THEME_KEY = 'netadmin_midterm_theme_v1';

export const EMPTY_PROGRESS: AppProgress = {
  answers: {},
  bookmarks: [],
  completedSections: [],
};

export function loadProgress(): AppProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    return {
      answers: parsed.answers ?? {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completedSections: Array.isArray(parsed.completedSections) ? parsed.completedSections : [],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(progress: AppProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function normalizeText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[`'"]/g, '')
    .replace(/\s+/g, ' ');
}

export function isFillBlankCorrect(question: FillBlankQuestion, userInput: string): boolean {
  const normInput = normalizeText(userInput);
  if (!normInput) return false;
  return question.acceptedAnswers.some((ans) => normalizeText(ans) === normInput);
}
