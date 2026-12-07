import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  ClipboardList,
  Lightbulb,
  Printer,
  Terminal,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import type { ChapterId, NoteCallout } from '../types';

interface ChapterNotesViewProps {
  chapterId: ChapterId;
  completedSections: string[];
  onToggleSectionComplete: (sectionId: string) => void;
  onStartQuiz: () => void;
  onSwitchChapter: (chapterId: ChapterId) => void;
}

const CALLOUT_STYLES: Record<
  NoteCallout['variant'],
  { wrapper: string; icon: typeof Lightbulb; labelColor: string }
> = {
  'exam-tip': {
    wrapper:
      'border-indigo-200 bg-indigo-50/70 dark:border-indigo-900/60 dark:bg-indigo-950/35',
    icon: Lightbulb,
    labelColor: 'text-indigo-700 dark:text-indigo-300',
  },
  warning: {
    wrapper:
      'border-amber-200 bg-amber-50/80 dark:border-amber-900/60 dark:bg-amber-950/35',
    icon: AlertTriangle,
    labelColor: 'text-amber-800 dark:text-amber-300',
  },
  command: {
    wrapper:
      'border-slate-300 bg-slate-900 text-slate-100 dark:border-slate-700 dark:bg-slate-950',
    icon: Terminal,
    labelColor: 'text-emerald-400',
  },
  definition: {
    wrapper:
      'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/35',
    icon: BookMarked,
    labelColor: 'text-emerald-700 dark:text-emerald-300',
  },
};

export function ChapterNotesView({
  chapterId,
  completedSections,
  onToggleSectionComplete,
  onStartQuiz,
  onSwitchChapter,
}: ChapterNotesViewProps) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId)!;
  const doneCount = chapter.sections.filter((s) => completedSections.includes(s.id)).length;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Sticky Table of Contents Sidebar */}
        <aside className="no-print hidden lg:block">
          <div className="sticky top-20 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {chapter.shortTitle} Contents
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {doneCount} of {chapter.sections.length} sections reviewed
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{
                    width: `${Math.round((doneCount / chapter.sections.length) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <nav className="space-y-1">
              {chapter.sections.map((sec) => {
                const isDone = completedSections.includes(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    {isDone ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    ) : (
                      <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-600" />
                    )}
                    <span className="leading-snug">{sec.title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={onStartQuiz}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
              >
                <ClipboardList className="h-3.5 w-3.5" />
                Practice {chapter.shortTitle} Quiz (80)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF Notes
              </button>
            </div>
          </div>
        </aside>

        {/* Main Notes Column */}
        <div className="space-y-6">
          {/* Header Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {chapter.shortTitle} • {chapter.slideCount} Slides
              </span>
              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
                >
                  <ClipboardList className="h-3.5 w-3.5" />
                  Take 80-Question Quiz
                </button>
              </div>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {chapter.title}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              {chapter.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {chapter.overview}
            </p>

            {/* Quick Facts Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {chapter.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {fact.label}
                  </div>
                  <div className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                    {fact.value}
                  </div>
                  {fact.detail && (
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {fact.detail}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Learning Objectives */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="mb-2 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Chapter Learning Objectives
              </div>
              <ul className="grid gap-1.5 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-2">
                {chapter.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Note Sections */}
          {chapter.sections.map((section) => {
            const isDone = completedSections.includes(section.id);
            return (
              <section
                id={section.id}
                key={section.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                      {section.slideRef}
                    </div>
                    <h2 className="mt-0.5 text-xl font-bold text-slate-900 dark:text-white">
                      {section.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSectionComplete(section.id)}
                    className={`no-print inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isDone ? 'Reviewed' : 'Mark Reviewed'}
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {section.summary}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.subgroups && section.subgroups.length > 0 && (
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {section.subgroups.map((sg) => (
                      <div
                        key={sg.heading}
                        className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {sg.heading}
                        </h3>
                        <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                          {sg.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {section.tables &&
                  section.tables.map((table, idx) => (
                    <div key={idx} className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                      {table.title && (
                        <div className="border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                          {table.title}
                        </div>
                      )}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-slate-50 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:bg-slate-950 dark:text-slate-400">
                            <tr>
                              {table.headers.map((h) => (
                                <th key={h} className="px-4 py-2.5">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="bg-white transition hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/40"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-2.5 align-top leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-semibold text-slate-900 dark:text-white'
                                        : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                {section.callouts &&
                  section.callouts.map((c, idx) => {
                    const style = CALLOUT_STYLES[c.variant];
                    const Icon = style.icon;
                    const isCmd = c.variant === 'command';
                    return (
                      <div
                        key={idx}
                        className={`mt-5 rounded-xl border p-4 ${style.wrapper}`}
                      >
                        <div className={`flex items-center gap-2 text-xs font-bold uppercase ${style.labelColor}`}>
                          <Icon className="h-4 w-4" />
                          <span>{c.title}</span>
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                            isCmd
                              ? 'font-mono text-slate-200'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {c.body}
                        </p>
                      </div>
                    );
                  })}
              </section>
            );
          })}

          {/* Bottom Navigation Footer */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Finished reviewing {chapter.shortTitle}?
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Test yourself on all 80 questions (30 T/F, 40 Multiple Choice, 10 Fill-in-the-Blank).
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {chapterId < 3 && (
                <button
                  type="button"
                  onClick={() => onSwitchChapter((chapterId + 1) as ChapterId)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  Next: Chapter {chapterId + 1} Notes
                </button>
              )}
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
              >
                Start {chapter.shortTitle} Quiz
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
