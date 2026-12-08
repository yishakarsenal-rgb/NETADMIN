import { useEffect, useMemo, useState } from "react";
import { ChapterView } from "./components/ChapterView";
import { Navbar, type ActiveRoute } from "./components/Navbar";
import { OverviewPage } from "./components/OverviewPage";
import { QuizEngine } from "./components/QuizEngine";
import { SearchModal } from "./components/SearchModal";
import { ALL_QUESTIONS, getQuestionsByChapter } from "./data/questions";
import type { AppProgress, ChapterId, UserAnswer } from "./types";
import {
  EMPTY_PROGRESS,
  loadProgress,
  loadTheme,
  saveProgress,
  saveTheme,
} from "./utils/storage";

export function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: "home" });
  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());
  const [theme, setTheme] = useState<"light" | "dark">(() => loadTheme());
  const [searchOpen, setSearchOpen] = useState(false);
  const [focusQuestionId, setFocusQuestionId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const totals = useMemo(() => {
    const totalAnswered = Object.keys(progress.answers).length;
    const totalCorrect = Object.values(progress.answers).filter(
      (a) => a.isCorrect,
    ).length;
    return {
      totalAnswered,
      totalCorrect,
      totalQuestions: ALL_QUESTIONS.length,
    };
  }, [progress.answers]);

  const handleRecordAnswer = (questionId: string, answer: UserAnswer) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answer,
      },
    }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== questionId)
          : [...prev.bookmarks, questionId],
      };
    });
  };

  const handleToggleSectionComplete = (sectionId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSections.includes(sectionId);
      return {
        ...prev,
        completedSections: exists
          ? prev.completedSections.filter((id) => id !== sectionId)
          : [...prev.completedSections, sectionId],
      };
    });
  };

  const handleResetChapterAnswers = (chapterId: ChapterId) => {
    const chIds = new Set(getQuestionsByChapter(chapterId).map((q) => q.id));
    setProgress((prev) => {
      const nextAnswers = { ...prev.answers };
      for (const id of chIds) {
        delete nextAnswers[id];
      }
      return { ...prev, answers: nextAnswers };
    });
  };

  const handleResetAll = () => {
    setProgress(EMPTY_PROGRESS);
  };

  const navigate = (next: ActiveRoute) => {
    setFocusQuestionId(null);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        route={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        totalAnswered={totals.totalAnswered}
        totalQuestions={totals.totalQuestions}
        totalCorrect={totals.totalCorrect}
      />

      <main className="pb-16">
        {route.view === "home" && (
          <OverviewPage
            progress={progress}
            onOpenChapter={(chapterId, tab) =>
              navigate({ view: "chapter", chapterId, tab })
            }
            onOpenMockExam={() => navigate({ view: "mock-exam" })}
            onResetAll={handleResetAll}
          />
        )}

        {route.view === "chapter" && (
          <ChapterView
            chapterId={route.chapterId}
            tab={route.tab}
            initialFocusQuestionId={focusQuestionId}
            progress={progress}
            onChangeTab={(tab) => {
              setFocusQuestionId(null);
              setRoute({ view: "chapter", chapterId: route.chapterId, tab });
            }}
            onSwitchChapter={(chapterId) =>
              navigate({ view: "chapter", chapterId, tab: "notes" })
            }
            onToggleSectionComplete={handleToggleSectionComplete}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onResetChapterAnswers={handleResetChapterAnswers}
          />
        )}

        {route.view === "mock-exam" && (
          <QuizEngine
            isMockExam
            progress={progress}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onResetChapterAnswers={handleResetChapterAnswers}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto max-w-7xl px-4">
          System &amp; Network Administration Midterm Prep • Chapters 1–3 Notes
          &amp; 240 Practice Questions (30 T/F, 40 MCQ, 10 Fill per
          chapter).Made by Yishak. All rights reserved. &copy; 2026.
        </div>
      </footer>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectNote={(chapterId, sectionId) => {
          setFocusQuestionId(null);
          setRoute({ view: "chapter", chapterId, tab: "notes" });
          setTimeout(() => {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }}
        onSelectQuestion={(chapterId, questionId) => {
          setFocusQuestionId(questionId);
          setRoute({ view: "chapter", chapterId, tab: "quiz" });
        }}
      />
    </div>
  );
}

export default App;
