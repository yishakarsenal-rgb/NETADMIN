import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  HelpCircle,
  LayoutGrid,
  List,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { CHAPTERS } from "../data/chapters";
import { ALL_QUESTIONS, getQuestionsByChapter } from "../data/questions";
import type {
  AppProgress,
  ChapterId,
  FillBlankQuestion,
  QuestionType,
  QuizQuestion,
  UserAnswer,
} from "../types";
import { isFillBlankCorrect } from "../utils/storage";

type FilterTab = "all" | "tf" | "mcq" | "fill" | "bookmarked" | "missed";
type QuizMode = "study" | "exam";
type LayoutMode = "focus" | "worksheet";

interface QuizEngineProps {
  chapterId?: ChapterId;
  isMockExam?: boolean;
  initialFocusQuestionId?: string | null;
  progress: AppProgress;
  onRecordAnswer: (questionId: string, answer: UserAnswer) => void;
  onToggleBookmark: (questionId: string) => void;
  onResetChapterAnswers: (chapterId: ChapterId) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function QuizEngine({
  chapterId,
  isMockExam = false,
  initialFocusQuestionId = null,
  progress,
  onRecordAnswer,
  onToggleBookmark,
  onResetChapterAnswers,
}: QuizEngineProps) {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [mode, setMode] = useState<QuizMode>(isMockExam ? "exam" : "study");
  const [layout, setLayout] = useState<LayoutMode>("focus");
  const [focusIdx, setFocusIdx] = useState(0);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [draftFill, setDraftFill] = useState<Record<string, string>>({});
  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});

  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<string, UserAnswer>>(
    {},
  );
  const [examSecondsLeft, setExamSecondsLeft] = useState(45 * 60);
  const [examTimerEnabled, setExamTimerEnabled] = useState(true);

  // Mock exam configuration
  const [mockChapters, setMockChapters] = useState<ChapterId[]>([1, 2, 3]);
  const [mockCount, setMockCount] = useState<number>(60);
  const [mockPoolIds, setMockPoolIds] = useState<string[] | null>(null);

  // Reset local view state when switching chapters or modes
  useEffect(() => {
    setFilter("all");
    setMode(isMockExam ? "exam" : "study");
    setShuffledOrder(null);
    setFocusIdx(0);
    setExamStarted(false);
    setExamSubmitted(false);
    setExamAnswers({});
    setMockPoolIds(null);
  }, [chapterId, isMockExam]);

  // Base questions for the current view
  const baseQuestions = useMemo(() => {
    if (isMockExam) {
      if (mockPoolIds) {
        const map = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
        return mockPoolIds
          .map((id) => map.get(id))
          .filter(Boolean) as QuizQuestion[];
      }
      return ALL_QUESTIONS.filter((q) => mockChapters.includes(q.chapterId));
    }
    return chapterId ? getQuestionsByChapter(chapterId) : ALL_QUESTIONS;
  }, [chapterId, isMockExam, mockChapters, mockPoolIds]);

  // Jump directly to a searched question if provided
  useEffect(() => {
    if (!initialFocusQuestionId) return;
    setFilter("all");
    setMode("study");
    setLayout("focus");
    setShuffledOrder(null);
    const idx = baseQuestions.findIndex((q) => q.id === initialFocusQuestionId);
    if (idx >= 0) setFocusIdx(idx);
  }, [initialFocusQuestionId, baseQuestions]);

  // Countdown timer in Exam Mode
  useEffect(() => {
    if (mode !== "exam" || !examStarted || examSubmitted || !examTimerEnabled)
      return;
    if (examSecondsLeft <= 0) {
      setExamSubmitted(true);
      return;
    }
    const timer = window.setInterval(() => {
      setExamSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, examStarted, examSubmitted, examTimerEnabled, examSecondsLeft]);

  const activeAnswers = mode === "exam" ? examAnswers : progress.answers;

  const counts = useMemo(() => {
    const tf = baseQuestions.filter((q) => q.type === "tf").length;
    const mcq = baseQuestions.filter((q) => q.type === "mcq").length;
    const fill = baseQuestions.filter((q) => q.type === "fill").length;
    const bookmarked = baseQuestions.filter((q) =>
      progress.bookmarks.includes(q.id),
    ).length;
    const missed = baseQuestions.filter((q) => {
      const a = activeAnswers[q.id];
      return a && !a.isCorrect;
    }).length;
    return { all: baseQuestions.length, tf, mcq, fill, bookmarked, missed };
  }, [baseQuestions, progress.bookmarks, activeAnswers]);

  const filteredQuestions = useMemo(() => {
    let list = baseQuestions;
    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, i) => [id, i]));
      list = [...baseQuestions].sort(
        (a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999),
      );
    }
    return list.filter((q) => {
      if (filter === "tf" || filter === "mcq" || filter === "fill")
        return q.type === filter;
      if (filter === "bookmarked") return progress.bookmarks.includes(q.id);
      if (filter === "missed") {
        const a = activeAnswers[q.id];
        return Boolean(a && !a.isCorrect);
      }
      return true;
    });
  }, [baseQuestions, shuffledOrder, filter, progress.bookmarks, activeAnswers]);

  useEffect(() => {
    if (focusIdx >= filteredQuestions.length) {
      setFocusIdx(Math.max(0, filteredQuestions.length - 1));
    }
  }, [filteredQuestions.length, focusIdx]);

  const handleAnswer = (q: QuizQuestion, nextAnswer: UserAnswer) => {
    if (mode === "exam") {
      if (examSubmitted) return;
      setExamAnswers((prev) => ({ ...prev, [q.id]: nextAnswer }));
    } else {
      onRecordAnswer(q.id, nextAnswer);
    }
  };

  const handleToggleShuffle = () => {
    if (shuffledOrder) {
      setShuffledOrder(null);
    } else {
      setShuffledOrder(shuffleArray(baseQuestions.map((q) => q.id)));
    }
    setFocusIdx(0);
  };

  const startExam = () => {
    let pool = ALL_QUESTIONS;
    if (isMockExam) {
      const eligible = ALL_QUESTIONS.filter((q) =>
        mockChapters.includes(q.chapterId),
      );
      const picked = shuffleArray(eligible).slice(
        0,
        Math.min(mockCount, eligible.length),
      );
      setMockPoolIds(picked.map((q) => q.id));
      pool = picked;
      setExamSecondsLeft(Math.max(10, Math.round(picked.length * 0.75)) * 60);
    } else {
      pool = baseQuestions;
      setShuffledOrder(shuffleArray(baseQuestions.map((q) => q.id)));
      setExamSecondsLeft(45 * 60);
    }
    setExamAnswers({});
    setDraftFill({});
    setExamSubmitted(false);
    setExamStarted(true);
    setFilter("all");
    setFocusIdx(0);
    void pool;
  };

  const submitExam = () => {
    // Evaluate any unsubmitted fill-in-the-blank drafts automatically on submit
    const updated: Record<string, UserAnswer> = { ...examAnswers };
    for (const q of baseQuestions) {
      if (q.type === "fill" && !updated[q.id] && draftFill[q.id]?.trim()) {
        const txt = draftFill[q.id];
        updated[q.id] = {
          questionId: q.id,
          isCorrect: isFillBlankCorrect(q, txt),
          textInput: txt,
        };
      }
    }
    setExamAnswers(updated);
    setExamSubmitted(true);
    // Also persist graded answers into overall progress? Keep exam separate or optionally save:
    // Let's save exam answers to progress so Overview reflects completed practice too!
    Object.entries(updated).forEach(([qId, ans]) => onRecordAnswer(qId, ans));
  };

  // Exam summary metrics
  const examStats = useMemo(() => {
    const total = baseQuestions.length;
    const answered = baseQuestions.filter((q) => examAnswers[q.id]).length;
    const correct = baseQuestions.filter(
      (q) => examAnswers[q.id]?.isCorrect,
    ).length;
    const byType = (t: QuestionType) => {
      const sub = baseQuestions.filter((q) => q.type === t);
      const ok = sub.filter((q) => examAnswers[q.id]?.isCorrect).length;
      return { total: sub.length, correct: ok };
    };
    return {
      total,
      answered,
      correct,
      pct: total > 0 ? Math.round((correct / total) * 100) : 0,
      tf: byType("tf"),
      mcq: byType("mcq"),
      fill: byType("fill"),
    };
  }, [baseQuestions, examAnswers]);

  const studyStats = useMemo(() => {
    const total = baseQuestions.length;
    const answered = baseQuestions.filter((q) => progress.answers[q.id]).length;
    const correct = baseQuestions.filter(
      (q) => progress.answers[q.id]?.isCorrect,
    ).length;
    return { total, answered, correct };
  }, [baseQuestions, progress.answers]);

  // Render Mock Exam Setup Lobby if mock exam not started
  if (isMockExam && !examStarted) {
    const availableCount = ALL_QUESTIONS.filter((q) =>
      mockChapters.includes(q.chapterId),
    ).length;
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Cross-Chapter Midterm Simulator
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Build Your Custom Midterm Practice Exam
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Combine questions from Chapters 1, 2, and 3 into a shuffled, timed
            exam simulation—then review your breakdown by question type
            (True/False, Multiple Choice, and Fill-in-the-Blank).
          </p>

          <div className="mt-6 space-y-6">
            <div>
              <label className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Include Chapters
              </label>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {CHAPTERS.map((ch) => {
                  const selected = mockChapters.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setMockChapters((prev) =>
                          prev.includes(ch.id)
                            ? prev.length > 1
                              ? prev.filter((id) => id !== ch.id)
                              : prev
                            : [...prev, ch.id].sort(),
                        );
                      }}
                      className={`rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500 dark:border-indigo-500 dark:bg-indigo-950/40"
                          : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                          {ch.shortTitle}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          80 Qs
                        </span>
                      </div>
                      <div className="mt-1 line-clamp-1 text-sm font-bold text-slate-900 dark:text-white">
                        {ch.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  2. Question Count (Max {availableCount})
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[20, 40, 60, 80, 120, 240]
                    .filter((n) => n <= availableCount || n === availableCount)
                    .map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setMockCount(n)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                          mockCount === n
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {n === availableCount ? `All (${n})` : `${n} Qs`}
                      </button>
                    ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  3. Countdown Timer
                </label>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setExamTimerEnabled(true)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      examTimerEnabled
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    Timed (~
                    {Math.max(
                      10,
                      Math.round(Math.min(mockCount, availableCount) * 0.75),
                    )}{" "}
                    min)
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamTimerEnabled(false)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      !examTimerEnabled
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    Untimed
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={startExam}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <Play className="h-4 w-4" />
                Start Midterm Simulation ({Math.min(
                  mockCount,
                  availableCount,
                )}{" "}
                Questions)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render a single question card
  const renderQuestionCard = (q: QuizQuestion, displayNumber: number) => {
    const answer = activeAnswers[q.id];
    const showFeedback = mode === "study" ? Boolean(answer) : examSubmitted;
    const isBookmarked = progress.bookmarks.includes(q.id);
    const chapterLabel = `Ch ${q.chapterId}`;

    return (
      <div
        key={q.id}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition dark:border-slate-800 dark:bg-slate-900 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-100 px-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              #{displayNumber}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                q.type === "tf"
                  ? "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                  : q.type === "mcq"
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                    : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
              }`}
            >
              {q.type === "tf"
                ? "True / False"
                : q.type === "mcq"
                  ? "Multiple Choice"
                  : "Fill in Blank"}
            </span>
            {isMockExam && (
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {chapterLabel}
              </span>
            )}
            <span className="text-[11px] font-medium text-slate-400">
              {q.slideRef}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(q.id)}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold transition ${
              isBookmarked
                ? "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`}
            />
            <span className="hidden sm:inline">
              {isBookmarked ? "Saved" : "Save"}
            </span>
          </button>
        </div>

        <h3 className="mt-3 text-base leading-relaxed font-semibold text-slate-900 dark:text-white">
          {q.prompt}
        </h3>

        {/* TRUE / FALSE INPUT */}
        {q.type === "tf" && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[true, false].map((val) => {
              const selected = answer?.selectedBool === val;
              const isTrueOption = q.answer === val;

              let btnStyle =
                "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-indigo-700";

              if (showFeedback) {
                if (isTrueOption) {
                  btnStyle =
                    "border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200";
                } else if (selected && !isTrueOption) {
                  btnStyle =
                    "border-rose-500 bg-rose-50 text-rose-900 ring-1 ring-rose-500 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200";
                } else {
                  btnStyle =
                    "border-slate-200 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-600";
                }
              } else if (selected) {
                btnStyle =
                  "border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-200";
              }

              return (
                <button
                  key={String(val)}
                  type="button"
                  disabled={mode === "exam" && examSubmitted}
                  onClick={() =>
                    handleAnswer(q, {
                      questionId: q.id,
                      isCorrect: val === q.answer,
                      selectedBool: val,
                    })
                  }
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-bold transition ${btnStyle}`}
                >
                  <span>{val ? "True" : "False"}</span>
                  {showFeedback && isTrueOption && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {showFeedback && selected && !isTrueOption && (
                    <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* MULTIPLE CHOICE INPUT */}
        {q.type === "mcq" && (
          <div className="mt-4 space-y-2.5">
            {q.options.map((opt, idx) => {
              const letter = ["A", "B", "C", "D"][idx];
              const selected = answer?.selectedIndex === idx;
              const isCorrectOption = q.answerIndex === idx;

              let optStyle =
                "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-indigo-700";

              if (showFeedback) {
                if (isCorrectOption) {
                  optStyle =
                    "border-emerald-500 bg-emerald-50/90 text-emerald-950 ring-1 ring-emerald-500 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100";
                } else if (selected && !isCorrectOption) {
                  optStyle =
                    "border-rose-500 bg-rose-50/90 text-rose-950 ring-1 ring-rose-500 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-100";
                } else {
                  optStyle =
                    "border-slate-200 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-500";
                }
              } else if (selected) {
                optStyle =
                  "border-indigo-600 bg-indigo-50 text-indigo-950 ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-100";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={mode === "exam" && examSubmitted}
                  onClick={() =>
                    handleAnswer(q, {
                      questionId: q.id,
                      isCorrect: idx === q.answerIndex,
                      selectedIndex: idx,
                    })
                  }
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${optStyle}`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {letter}
                  </span>
                  <span className="flex-1 leading-snug font-medium">{opt}</span>
                  {showFeedback && isCorrectOption && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {showFeedback && selected && !isCorrectOption && (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* FILL IN THE BLANK INPUT */}
        {q.type === "fill" && (
          <FillBlankControl
            question={q}
            answer={answer}
            mode={mode}
            examSubmitted={examSubmitted}
            draft={draftFill[q.id] ?? answer?.textInput ?? ""}
            onDraftChange={(val) => {
              setDraftFill((prev) => ({ ...prev, [q.id]: val }));
              if (mode === "exam" && !examSubmitted) {
                handleAnswer(q, {
                  questionId: q.id,
                  isCorrect: isFillBlankCorrect(q, val),
                  textInput: val,
                });
              }
            }}
            onCheck={(val) =>
              handleAnswer(q, {
                questionId: q.id,
                isCorrect: isFillBlankCorrect(q, val),
                textInput: val,
              })
            }
            onReveal={() =>
              handleAnswer(q, {
                questionId: q.id,
                isCorrect: false,
                textInput: q.displayAnswer,
                revealed: true,
              })
            }
            hintVisible={Boolean(visibleHints[q.id])}
            onToggleHint={() =>
              setVisibleHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
            }
          />
        )}

        {/* Explanation Banner */}
        {showFeedback && (
          <div
            className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
              answer?.isCorrect
                ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-200"
                : "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 font-bold">
              {answer?.isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Correct</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  <span>
                    {q.type === "tf"
                      ? `Answer: ${q.answer ? "True" : "False"}`
                      : q.type === "mcq"
                        ? `Correct Option: ${["A", "B", "C", "D"][q.answerIndex]}`
                        : `Correct Answer: ${q.displayAnswer}`}
                  </span>
                </>
              )}
              <span className="ml-auto font-semibold opacity-75">
                {q.slideRef}
              </span>
            </div>
            <p className="mt-1 opacity-95">{q.explanation}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      {/* Top Control Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              {isMockExam
                ? "Midterm Exam Simulator"
                : `Chapter ${chapterId} Practice Bank`}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {isMockExam
                  ? `${baseQuestions.length}-Question Mixed Exam`
                  : "30 T/F · 40 Choose · 10 Fill-in-Blank"}
              </h2>
              {mode === "study" && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {studyStats.answered}/{studyStats.total} answered (
                  {studyStats.correct} correct)
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Study vs Exam Mode Switcher (for Chapter Quiz) */}
            {!isMockExam && (
              <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMode("study");
                    setExamStarted(false);
                    setExamSubmitted(false);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    mode === "study"
                      ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Study Mode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("exam");
                    if (!examStarted) startExam();
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    mode === "exam"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Timed Exam
                </button>
              </div>
            )}

            {/* Timer Pill in Exam Mode */}
            {mode === "exam" && examStarted && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-bold ${
                  examSecondsLeft < 180 && examTimerEnabled && !examSubmitted
                    ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300"
                    : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                {examTimerEnabled ? formatTimer(examSecondsLeft) : "Untimed"}
              </div>
            )}

            {/* Layout Toggle */}
            <div className="flex rounded-xl border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setLayout("focus")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  layout === "focus"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 dark:text-slate-300"
                }`}
                title="One question at a time"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Focus
              </button>
              <button
                type="button"
                onClick={() => setLayout("worksheet")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  layout === "worksheet"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 dark:text-slate-300"
                }`}
                title="Scrollable list of all filtered questions"
              >
                <List className="h-3.5 w-3.5" />
                Worksheet
              </button>
            </div>

            {mode === "study" && (
              <button
                type="button"
                onClick={handleToggleShuffle}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  shuffledOrder
                    ? "border-indigo-400 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
                {shuffledOrder ? "Shuffled" : "Shuffle"}
              </button>
            )}

            {mode === "study" && chapterId && studyStats.answered > 0 && (
              <button
                type="button"
                onClick={() => onResetChapterAnswers(chapterId)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          {(
            [
              { id: "all", label: "All", count: counts.all },
              { id: "tf", label: "True / False", count: counts.tf },
              { id: "mcq", label: "Multiple Choice", count: counts.mcq },
              { id: "fill", label: "Fill in Blank", count: counts.fill },
              { id: "bookmarked", label: "Saved", count: counts.bookmarked },
              { id: "missed", label: "Missed", count: counts.missed },
            ] as { id: FilterTab; label: string; count: number }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setFocusIdx(0);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filter === tab.id
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-md px-1.5 py-0.2 text-[10px] font-bold ${
                  filter === tab.id
                    ? "bg-white/20 text-current dark:bg-slate-900/15"
                    : "bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}

          {mode === "exam" && !examSubmitted && (
            <button
              type="button"
              onClick={submitExam}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
            >
              <Check className="h-3.5 w-3.5" />
              Submit Exam ({examStats.answered}/{examStats.total})
            </button>
          )}
        </div>
      </div>

      {/* Exam Results Summary Banner */}
      {mode === "exam" && examSubmitted && (
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-emerald-50 p-6 shadow-sm dark:border-indigo-900 dark:from-indigo-950/50 dark:via-slate-900 dark:to-emerald-950/40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                  Exam Graded
                </div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {examStats.correct} / {examStats.total} ({examStats.pct}%)
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-center">
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[11px] font-semibold text-slate-500">
                  True / False
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {examStats.tf.correct}/{examStats.tf.total}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[11px] font-semibold text-slate-500">
                  Multiple Choice
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {examStats.mcq.correct}/{examStats.mcq.total}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[11px] font-semibold text-slate-500">
                  Fill in Blank
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {examStats.fill.correct}/{examStats.fill.total}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isMockExam) {
                  setExamStarted(false);
                } else {
                  startExam();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isMockExam ? "New Mock Exam" : "Retake Chapter Exam"}
            </button>
          </div>
        </div>
      )}

      {/* Empty Filter State */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <HelpCircle className="mx-auto h-8 w-8 text-slate-400" />
          <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
            No questions in this filter yet
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {filter === "missed"
              ? "Great job! You do not have any missed questions here."
              : "Bookmark questions with the Save button or switch back to All."}
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white"
          >
            Show All Questions
          </button>
        </div>
      ) : layout === "focus" ? (
        /* FOCUS CARD MODE */
        <div className="grid gap-6 lg:grid-cols-[1fr_270px]">
          <div className="space-y-4">
            {renderQuestionCard(filteredQuestions[focusIdx], focusIdx + 1)}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={focusIdx === 0}
                onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Question {focusIdx + 1} of {filteredQuestions.length}
              </div>
              <button
                type="button"
                disabled={focusIdx >= filteredQuestions.length - 1}
                onClick={() =>
                  setFocusIdx((i) =>
                    Math.min(filteredQuestions.length - 1, i + 1),
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-40 dark:bg-white dark:text-slate-900"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Navigator
              </span>
              <span className="text-[11px] text-slate-400">
                {filteredQuestions.length} items
              </span>
            </div>
            <div className="grid max-h-96 grid-cols-5 gap-1.5 overflow-y-auto pr-1">
              {filteredQuestions.map((q, idx) => {
                const ans = activeAnswers[q.id];
                const isCurrent = idx === focusIdx;
                const revealResult =
                  mode === "study" ? Boolean(ans) : examSubmitted;

                let cellStyle =
                  "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400";

                if (revealResult && ans) {
                  cellStyle = ans.isCorrect
                    ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300";
                } else if (ans) {
                  cellStyle =
                    "border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300";
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setFocusIdx(idx)}
                    className={`relative h-8 rounded-lg border text-xs font-bold transition ${cellStyle} ${
                      isCurrent
                        ? "ring-2 ring-indigo-600 ring-offset-1 dark:ring-offset-slate-900"
                        : ""
                    }`}
                  >
                    {idx + 1}
                    {progress.bookmarks.includes(q.id) && (
                      <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      ) : (
        /* WORKSHEET MODE */
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => renderQuestionCard(q, idx + 1))}
        </div>
      )}
    </div>
  );
}

interface FillBlankControlProps {
  question: FillBlankQuestion;
  answer?: UserAnswer;
  mode: QuizMode;
  examSubmitted: boolean;
  draft: string;
  onDraftChange: (val: string) => void;
  onCheck: (val: string) => void;
  onReveal: () => void;
  hintVisible: boolean;
  onToggleHint: () => void;
}

function FillBlankControl({
  question,
  answer,
  mode,
  examSubmitted,
  draft,
  onDraftChange,
  onCheck,
  onReveal,
  hintVisible,
  onToggleHint,
}: FillBlankControlProps) {
  return (
    <div className="mt-4 space-y-2.5">
      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={draft}
          disabled={mode === "exam" && examSubmitted}
          onChange={(e) => onDraftChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && mode === "study" && draft.trim()) {
              onCheck(draft);
            }
          }}
          placeholder="Type your answer here..."
          className="min-w-48 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-70 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
        {mode === "study" && (
          <>
            <button
              type="button"
              disabled={!draft.trim()}
              onClick={() => onCheck(draft)}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-40"
            >
              Check Answer
            </button>
            {!answer && (
              <button
                type="button"
                onClick={onReveal}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <Eye className="h-3.5 w-3.5" />
                Reveal
              </button>
            )}
          </>
        )}
      </div>

      {question.hint && !examSubmitted && (
        <div>
          <button
            type="button"
            onClick={onToggleHint}
            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            {hintVisible ? "Hide hint" : "Need a hint?"}
          </button>
          {hintVisible && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Hint: {question.hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
