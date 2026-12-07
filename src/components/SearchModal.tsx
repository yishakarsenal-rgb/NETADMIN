import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, HelpCircle, Search, X } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { ALL_QUESTIONS } from '../data/questions';
import type { ChapterId } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNote: (chapterId: ChapterId, sectionId: string) => void;
  onSelectQuestion: (chapterId: ChapterId, questionId: string) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectNote,
  onSelectQuestion,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { notes: [], questions: [] };

    const notes = CHAPTERS.flatMap((ch) =>
      ch.sections
        .filter((sec) => {
          const hay = [
            sec.title,
            sec.summary,
            ...(sec.bullets ?? []),
            ...(sec.subgroups?.flatMap((sg) => [sg.heading, ...sg.bullets]) ?? []),
            ...(sec.callouts?.map((c) => `${c.title} ${c.body}`) ?? []),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        })
        .map((sec) => ({
          chapterId: ch.id,
          chapterShort: ch.shortTitle,
          sectionId: sec.id,
          title: sec.title,
          slideRef: sec.slideRef,
          summary: sec.summary,
        }))
    ).slice(0, 8);

    const questions = ALL_QUESTIONS.filter(
      (item) =>
        item.prompt.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q)
    )
      .slice(0, 12)
      .map((item) => ({
        id: item.id,
        chapterId: item.chapterId,
        type: item.type,
        prompt: item.prompt,
        slideRef: item.slideRef,
      }));

    return { notes, questions };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes or any of the 240 questions (e.g., Ntds.dit, sconfig, Datacenter, DCPROMO)..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Type a keyword like <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">Server Core</code>,{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">TGT</code>, or{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">568-A</code> to search all chapters.
            </div>
          ) : results.notes.length === 0 && results.questions.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching notes or questions found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="space-y-4">
              {results.notes.length > 0 && (
                <div>
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Study Notes ({results.notes.length})
                  </div>
                  <div className="space-y-1">
                    {results.notes.map((n) => (
                      <button
                        key={n.sectionId}
                        type="button"
                        onClick={() => {
                          onSelectNote(n.chapterId, n.sectionId);
                          onClose();
                        }}
                        className="flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/70"
                      >
                        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                              {n.chapterShort}
                            </span>
                            <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                              {n.title}
                            </span>
                            <span className="ml-auto shrink-0 text-[11px] text-slate-400">
                              {n.slideRef}
                            </span>
                          </div>
                          <p className="line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                            {n.summary}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.questions.length > 0 && (
                <div>
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Practice Questions ({results.questions.length})
                  </div>
                  <div className="space-y-1">
                    {results.questions.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          onSelectQuestion(q.chapterId, q.id);
                          onClose();
                        }}
                        className="flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/70"
                      >
                        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">
                              Ch {q.chapterId}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {q.type === 'tf' ? 'T/F' : q.type === 'mcq' ? 'MCQ' : 'Fill'}
                            </span>
                            <span className="ml-auto text-slate-400">{q.slideRef}</span>
                          </div>
                          <p className="line-clamp-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                            {q.prompt}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
