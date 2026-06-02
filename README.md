# Linux Essentials Online Companion

**Interactive study companion for the Linux Essentials Complete Study Guide 2026 (Exam 010-160)**

By Eric Tomchik · ArcLight Press

## Features

- 🖥️ **Linux Virtual Terminal** — Browser-based terminal with 50+ real Linux commands, pipes, redirection, tab completion, and command history
- 🔬 **27 Guided Labs** — Side-by-side instructions and terminal with step-by-step progress tracking
- 📝 **Quizzes** — Chapter quizzes and timed practice exams with answer explanations and score tracking
- 🎴 **Flash Cards** — Glossary and chapter key terms with flip animations, shuffle, and category filters
- 📋 **Cheat Sheets** — Command reference tables by category with search and copy-to-clipboard
- 📖 **Glossary** — 78 searchable/filterable terms with category tags
- 📚 **Chapters** — All 19 chapters organized by 5 parts with objectives and key terms
- 🐛 **Errata Reporting** — Submit corrections directly through the companion

## Tech Stack

- **Frontend:** React + TypeScript + Tailwind CSS v4 + Vite
- **Backend:** Convex (errata reports + quiz attempt tracking)
- **UI Components:** shadcn/ui + Lucide icons + Framer Motion
- **Auth:** Convex Auth (optional, all pages are public)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or Node.js 18+
- A [Convex](https://convex.dev) account

### Setup

```bash
# Install dependencies
bun install

# Copy environment file
cp .env.example .env.local

# Set up Convex (follow prompts to create a new project)
bunx convex dev

# In another terminal, start the dev server
bun run dev
```

### Environment Variables

See `.env.example` for required variables:

- `VITE_CONVEX_URL` — Your Convex deployment URL
- `CONVEX_DEPLOY_KEY` — Convex deploy key (for production)

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── LinuxTerminal.tsx  # Virtual terminal emulator
│   └── ui/              # shadcn/ui components
├── data/                # Static book content
│   ├── chapters.ts      # 19 chapters with objectives
│   ├── commands.ts      # Command reference (8 categories)
│   ├── glossary.ts      # 78 glossary terms
│   ├── labs.ts          # 27 hands-on labs
│   └── quizzes.ts       # Chapter quizzes + practice exams
├── pages/               # Route pages
│   ├── LandingPage.tsx
│   ├── TerminalPage.tsx
│   ├── LabsPage.tsx
│   ├── QuizzesPage.tsx
│   ├── FlashCardsPage.tsx
│   ├── CheatSheetsPage.tsx
│   ├── GlossaryPage.tsx
│   ├── ChaptersPage.tsx
│   └── ErrataPage.tsx
└── lib/                 # Utilities and constants
convex/
├── schema.ts            # Database schema
├── errata.ts            # Errata report mutations/queries
└── quizAttempts.ts      # Quiz tracking mutations/queries
```

## Deployment

```bash
# Deploy Convex to production
bunx convex deploy --prod

# Build frontend
bun run build

# Deploy to Vercel, Netlify, or any static host
```

## License

© 2026 Eric Tomchik / ArcLight Press. All rights reserved.

## Contact

For errata and corrections: info@erictomchik.com
