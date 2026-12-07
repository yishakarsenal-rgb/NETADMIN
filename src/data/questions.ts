import { CHAPTER_1_QUESTIONS } from './questionsCh1';
import { CHAPTER_2_QUESTIONS } from './questionsCh2';
import { CHAPTER_3_QUESTIONS } from './questionsCh3';
import type { ChapterId, QuestionType, QuizQuestion } from '../types';

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...CHAPTER_1_QUESTIONS,
  ...CHAPTER_2_QUESTIONS,
  ...CHAPTER_3_QUESTIONS,
];

export function getQuestionsByChapter(chapterId: ChapterId): QuizQuestion[] {
  return ALL_QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getChapterTypeCounts(chapterId: ChapterId): Record<QuestionType, number> {
  const qs = getQuestionsByChapter(chapterId);
  return {
    tf: qs.filter((q) => q.type === 'tf').length,
    mcq: qs.filter((q) => q.type === 'mcq').length,
    fill: qs.filter((q) => q.type === 'fill').length,
  };
}
