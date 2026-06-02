import { Navigate, Route, Routes } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import { Toaster } from "./components/ui/sonner";
import { ThemeProvider } from "./contexts/ThemeContext";
import {
  LandingPage,
  TerminalPage,
  LabsPage,
  QuizzesPage,
  FlashCardsPage,
  CheatSheetsPage,
  GlossaryPage,
  ChaptersPage,
  ErrataPage,
} from "./pages";

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable={false}>
        <Toaster />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="/labs" element={<LabsPage />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="/flashcards" element={<FlashCardsPage />} />
          <Route path="/cheatsheets" element={<CheatSheetsPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/chapters" element={<ChaptersPage />} />
          <Route path="/errata" element={<ErrataPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
