# NetAdmin Midterm Prep — Chapters 1–3

An interactive study guide and 240-question exam preparation platform built from the **System & Network Administration** lecture slides (`Chapter-1.pptx`, `Chapter-2 all.pptx`, and `Chapter-3 all.pptx`).

[![Live Site](https://img.shields.io/badge/Live%20Demo-netadmin--iota.vercel.app-4F46E5?style=for-the-badge&logo=vercel&logoColor=white)](https://netadmin-iota.vercel.app/)
[![Questions](https://img.shields.io/badge/Question%20Bank-240%20Questions-059669?style=for-the-badge)](#course-coverage--question-bank)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> **Live Website:** [https://netadmin-iota.vercel.app/](https://netadmin-iota.vercel.app/)  

---

## Course Coverage & Question Bank

Each chapter includes complete, slide-accurate study notes paired with **80 practice questions** (**30 True/False**, **40 Multiple Choice**, **10 Fill-in-the-Blank**):

| Chapter | Topic | Source Slides | T / F | Multiple Choice | Fill in Blank | Total |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Chapter 1** | Introduction to System & Network Administration | 16 slides | 30 | 40 | 10 | **80** |
| **Chapter 2** | Deploying and Managing Windows Server 2022 | 56 slides | 30 | 40 | 10 | **80** |
| **Chapter 3** | Introduction to Active Directory Domain Services (AD DS) | 21 slides | 30 | 40 | 10 | **80** |
| **Total** | **Full Midterm Scope (Chapters 1–3)** | **93 slides** | **90** | **120** | **30** | **240** |

---

## Key Features

- **Structured Study Notes by Chapter**
  - Organized sections with slide citations, comparison tables (Windows Server editions, hardware limits, AD DS logical vs. physical components, backup schemes), and PowerShell/CLI callouts (`sconfig.cmd`, `Install-WindowsFeature`, `Uninstall-WindowsFeature`, `DCPROMO`).
  - Sticky section Table of Contents, **Mark Reviewed** progress tracking, and **Print / Save PDF** support.
- **Study Mode & Timed Exam Mode**
  - **Study Mode:** Instant answer checking, detailed explanations with slide references, optional hints for fill-in-the-blank items, and question shuffling.
  - **Timed Exam Mode:** Countdown timer with end-of-test grading broken down across True/False, Multiple Choice, and Fill-in-the-Blank.
- **Cross-Chapter Midterm Simulator**
  - Combine questions from any subset of Chapters 1–3 (`20`, `40`, `60`, `80`, `120`, or all `240` questions) in a shuffled simulation.
- **Focus & Worksheet Views**
  - Switch between **Focus View** (single-question card + numbered navigator grid) and **Worksheet View** (full scrollable question sheet).
- **Productivity & Accessibility**
  - Global `Ctrl+K` search across all study notes and all 240 questions.
  - Bookmark (**Save**) tricky questions and filter directly by **Missed** questions.
  - **Dark / Light Mode** toggle and automatic `localStorage` progress saving in the browser.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6
- **Styling:** Tailwind CSS v4, Lucide Icons
- **Hosting:** Vercel (`vercel.json` configured with SPA rewrites)

---

## Project Structure

```text
netadmin/
├── Chapter-1.pptx            # Source slides — Chapter 1
├── Chapter-2 all.pptx        # Source slides — Chapter 2
├── Chapter-3 all.pptx        # Source slides — Chapter 3
├── src/
│   ├── components/
│   │   ├── ChapterNotesView.tsx
│   │   ├── ChapterView.tsx
│   │   ├── Navbar.tsx
│   │   ├── OverviewPage.tsx
│   │   ├── QuizEngine.tsx
│   │   └── SearchModal.tsx
│   ├── data/
│   │   ├── chapters.ts       # Structured notes for Chapters 1–3
│   │   ├── questions.ts      # Combined 240-question index
│   │   ├── questionsCh1.ts   # 80 questions (30 T/F, 40 MCQ, 10 Fill)
│   │   ├── questionsCh2.ts   # 80 questions (30 T/F, 40 MCQ, 10 Fill)
│   │   └── questionsCh3.ts   # 80 questions (30 T/F, 40 MCQ, 10 Fill)
│   ├── utils/
│   │   └── storage.ts        # localStorage persistence & answer matching
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── vercel.json
└── package.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Deployment

This repository is deployed on Vercel at **[https://netadmin-iota.vercel.app/](https://netadmin-iota.vercel.app/)**. Pushing new commits to the `main` branch automatically triggers a fresh Vercel build using `npm run build` (`dist/`).
