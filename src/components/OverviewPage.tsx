import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  GraduationCap,
  Layers,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { CHAPTERS } from "../data/chapters";
import { ALL_QUESTIONS, getQuestionsByChapter } from "../data/questions";
import type { AppProgress, ChapterId } from "../types";

interface OverviewPageProps {
  progress: AppProgress;
  onOpenChapter: (chapterId: ChapterId, tab: "notes" | "quiz") => void;
  onOpenMockExam: () => void;
  onResetAll: () => void;
}

const ACCENT_STYLES: Record<
  "indigo" | "emerald" | "amber",
  { badge: string; bar: string; ring: string; button: string; iconBg: string }
> = {
  indigo: {
    badge:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    bar: "bg-indigo-600",
    ring: "hover:border-indigo-300 dark:hover:border-indigo-700",
    button: "bg-indigo-600 hover:bg-indigo-700 text-white",
    iconBg:
      "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  },
  emerald: {
    badge:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    bar: "bg-emerald-600",
    ring: "hover:border-emerald-300 dark:hover:border-emerald-700",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
    iconBg:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
  amber: {
    badge:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    bar: "bg-amber-500",
    ring: "hover:border-amber-300 dark:hover:border-amber-700",
    button: "bg-amber-600 hover:bg-amber-700 text-white",
    iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
};

export function OverviewPage({
  progress,
  onOpenChapter,
  onOpenMockExam,
  onResetAll,
}: OverviewPageProps) {
  const totalQuestions = ALL_QUESTIONS.length;
  const answeredCount = Object.keys(progress.answers).length;
  const correctCount = Object.values(progress.answers).filter(
    (a) => a.isCorrect,
  ).length;
  const missedCount = Object.values(progress.answers).filter(
    (a) => !a.isCorrect,
  ).length;
  const totalSections = CHAPTERS.reduce(
    (acc, ch) => acc + ch.sections.length,
    0,
  );
  const completedSections = progress.completedSections.length;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl dark:border-slate-800 sm:p-10">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" />
              System &amp; Network Administration • Chapters 1–3 Midterm Hub
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Master all 3 chapters before tomorrow&apos;s midterm.
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Structured chapter-by-chapter study notes built directly from
              every course slide and diagram, paired with{" "}
              <strong className="text-white">
                240 exam-focused practice questions
              </strong>{" "}
              (30 True/False, 40 Multiple Choice, and 10 Fill-in-the-Blank per
              chapter). Share the link with your friends and test yourselves in
              Study or Timed Exam mode.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenChapter(1, "notes")}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-indigo-50"
              >
                <BookOpen className="h-4 w-4 text-indigo-600" />
                Start Reading Chapter 1
              </button>
              <button
                type="button"
                onClick={onOpenMockExam}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <GraduationCap className="h-4 w-4" />
                Launch Mixed Midterm Simulator
              </button>
            </div>
          </div>

          {/* Live Readiness Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-88 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="text-xs font-medium text-slate-300">
                Questions Done
              </div>
              <div className="mt-1 text-2xl font-extrabold">
                {answeredCount}
                <span className="text-sm font-medium text-slate-400">
                  /{totalQuestions}
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="text-xs font-medium text-slate-300">Accuracy</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400">
                {answeredCount > 0
                  ? `${Math.round((correctCount / answeredCount) * 100)}%`
                  : "—"}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="text-xs font-medium text-slate-300">
                Sections Read
              </div>
              <div className="mt-1 text-2xl font-extrabold">
                {completedSections}
                <span className="text-sm font-medium text-slate-400">
                  /{totalSections}
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="text-xs font-medium text-slate-300">
                To Review
              </div>
              <div className="mt-1 text-2xl font-extrabold text-amber-300">
                {missedCount}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Course Chapters &amp; Practice Banks
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Each chapter includes complete slide notes plus 80 tailored
              questions (30 T/F · 40 Choose · 10 Fill).
            </p>
          </div>
          {(answeredCount > 0 ||
            completedSections > 0 ||
            progress.bookmarks.length > 0) && (
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-800 dark:hover:text-rose-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Progress
            </button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {CHAPTERS.map((ch) => {
            const style = ACCENT_STYLES[ch.accentColor];
            const questions = getQuestionsByChapter(ch.id);
            const chAnswered = questions.filter(
              (q) => progress.answers[q.id],
            ).length;
            const chCorrect = questions.filter(
              (q) => progress.answers[q.id]?.isCorrect,
            ).length;
            const chSectionsDone = ch.sections.filter((s) =>
              progress.completedSections.includes(s.id),
            ).length;
            const progressPct = Math.round(
              (chAnswered / questions.length) * 100,
            );

            const tfDone = questions.filter(
              (q) => q.type === "tf" && progress.answers[q.id],
            ).length;
            const mcqDone = questions.filter(
              (q) => q.type === "mcq" && progress.answers[q.id],
            ).length;
            const fillDone = questions.filter(
              (q) => q.type === "fill" && progress.answers[q.id],
            ).length;

            return (
              <article
                key={ch.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition ${style.ring} dark:border-slate-800 dark:bg-slate-900`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${style.badge}`}
                    >
                      {ch.shortTitle}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" />
                        {ch.slideCount} slides
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />~{ch.estimatedMinutes}m
                        read
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {ch.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {ch.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {ch.overview}
                  </p>

                  {/* Question Distribution Pills */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-950/70">
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        T / F
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {tfDone}/30
                      </div>
                    </div>
                    <div className="border-x border-slate-200 dark:border-slate-800">
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Choose
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {mcqDone}/40
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Fill Blank
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {fillDone}/10
                      </div>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        Quiz Progress ({chAnswered}/80)
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {chAnswered > 0
                          ? `${chCorrect}/${chAnswered} correct`
                          : `${progressPct}%`}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                        Notes reviewed: {chSectionsDone}/{ch.sections.length}{" "}
                        sections
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id, "notes")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id, "quiz")}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold shadow-xs transition ${style.button}`}
                  >
                    <ClipboardList className="h-3.5 w-3.5" />
                    Quiz (80 Qs)
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* High-Yield Last-Minute Cheat Sheet */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Last-Minute Midterm Quick-Numbers &amp; Commands
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                High-frequency numbers, paths, and commands directly from
                Chapters 1–3 slides.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              tag: "Ch 1",
              title: "P2P Threshold & Backups",
              text: "> 10 users requires client/server. Full backup copies all files; Incremental copies only changes since last full or incremental.",
            },
            {
              tag: "Ch 2",
              title: "Edition Caps",
              text: "Datacenter: unlimited VMs (640 cores, 4 TB). Standard: 2 VMs. Essentials: 25 users / 50 devices. Foundation: 15 users, no domain join.",
            },
            {
              tag: "Ch 2",
              title: "Commands & Hardware",
              text: "Min: 1.4 GHz 64-bit, 512 MB RAM, 32 GB disk. Default: Server Core (sconfig.cmd). Uninstall-WindowsFeature Server-Gui-Shell -Remove.",
            },
            {
              tag: "Ch 3",
              title: "AD DS Core Paths",
              text: "8 Logical / 4 Physical components. Ntds.dit (Jet DB) in C:\\Windows\\NTDS + SYSVOL. Only default OU: Domain Controllers. KDC issues TGTs.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {card.tag}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {card.title}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {missedCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                You currently have <strong>{missedCount}</strong> missed
                question{missedCount === 1 ? "" : "s"} saved. Open any
                chapter&apos;s Quiz tab and filter by <strong>Missed</strong> to
                drill weak spots!
              </span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
