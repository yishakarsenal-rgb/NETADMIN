import { BookOpen, ClipboardList } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import type { AppProgress, ChapterId, UserAnswer } from '../types';
import { ChapterNotesView } from './ChapterNotesView';
import { QuizEngine } from './QuizEngine';

interface ChapterViewProps {
  chapterId: ChapterId;
  tab: 'notes' | 'quiz';
  initialFocusQuestionId?: string | null;
  progress: AppProgress;
  onChangeTab: (tab: 'notes' | 'quiz') => void;
  onSwitchChapter: (chapterId: ChapterId) => void;
  onToggleSectionComplete: (sectionId: string) => void;
  onRecordAnswer: (questionId: string, answer: UserAnswer) => void;
  onToggleBookmark: (questionId: string) => void;
  onResetChapterAnswers: (chapterId: ChapterId) => void;
}

export function ChapterView({
  chapterId,
  tab,
  initialFocusQuestionId,
  progress,
  onChangeTab,
  onSwitchChapter,
  onToggleSectionComplete,
  onRecordAnswer,
  onToggleBookmark,
  onResetChapterAnswers,
}: ChapterViewProps) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId)!;

  return (
    <div>
      {/* Chapter Sub-Header Switcher */}
      <div className="no-print border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
              {chapter.shortTitle}
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {chapter.title}
            </span>
          </div>

          <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => onChangeTab('notes')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                tab === 'notes'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Study Notes ({chapter.sections.length} sections)
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                tab === 'quiz'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Practice Quiz (80 Qs)
            </button>
          </div>
        </div>
      </div>

      {tab === 'notes' ? (
        <ChapterNotesView
          chapterId={chapterId}
          completedSections={progress.completedSections}
          onToggleSectionComplete={onToggleSectionComplete}
          onStartQuiz={() => onChangeTab('quiz')}
          onSwitchChapter={onSwitchChapter}
        />
      ) : (
        <QuizEngine
          chapterId={chapterId}
          initialFocusQuestionId={initialFocusQuestionId}
          progress={progress}
          onRecordAnswer={onRecordAnswer}
          onToggleBookmark={onToggleBookmark}
          onResetChapterAnswers={onResetChapterAnswers}
        />
      )}
    </div>
  );
}
