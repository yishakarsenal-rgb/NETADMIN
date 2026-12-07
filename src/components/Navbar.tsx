import {
  BookOpen,
  GraduationCap,
  Moon,
  Search,
  ShieldCheck,
  Sun,
} from "lucide-react";
import type { ChapterId } from "../types";

export type ActiveRoute =
  | { view: "home" }
  | { view: "chapter"; chapterId: ChapterId; tab: "notes" | "quiz" }
  | { view: "mock-exam" };

interface NavbarProps {
  route: ActiveRoute;
  onNavigate: (next: ActiveRoute) => void;
  onOpenSearch: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  totalAnswered: number;
  totalQuestions: number;
  totalCorrect: number;
}

export function Navbar({
  route,
  onNavigate,
  onOpenSearch,
  theme,
  onToggleTheme,
  totalAnswered,
  totalQuestions,
  totalCorrect,
}: NavbarProps) {
  const pct =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate({ view: "home" })}
          className="flex items-center gap-2.5 text-left transition hover:opacity-90"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
              NetAdmin Prep
            </div>
            <div className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              Midterm Study &amp; 240-Question Hub
            </div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900 md:flex">
          <button
            type="button"
            onClick={() => onNavigate({ view: "home" })}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              route.view === "home"
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Overview
          </button>
          {([1, 2, 3] as ChapterId[]).map((id) => {
            const active = route.view === "chapter" && route.chapterId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() =>
                  onNavigate({
                    view: "chapter",
                    chapterId: id,
                    tab: route.view === "chapter" ? route.tab : "notes",
                  })
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-indigo-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                Chapter {id}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onNavigate({ view: "mock-exam" })}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              route.view === "mock-exam"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Midterm Simulator
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900 lg:flex">
            <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-medium text-slate-600 dark:text-slate-300">
              {totalAnswered}/{totalQuestions} ({pct}%)
            </span>
            {totalAnswered > 0 && (
              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {Math.round((totalCorrect / totalAnswered) * 100)}% acc
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 shadow-2xs transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
            title="Search notes & questions (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400 sm:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 dark:border-slate-900 md:hidden">
        <button
          type="button"
          onClick={() => onNavigate({ view: "home" })}
          className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
            route.view === "home"
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          Overview
        </button>
        {([1, 2, 3] as ChapterId[]).map((id) => {
          const active = route.view === "chapter" && route.chapterId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() =>
                onNavigate({
                  view: "chapter",
                  chapterId: id,
                  tab: route.view === "chapter" ? route.tab : "notes",
                })
              }
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                active
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              Ch {id}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => onNavigate({ view: "mock-exam" })}
          className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
            route.view === "mock-exam"
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          Mock Exam
        </button>
      </div>
    </header>
  );
}
