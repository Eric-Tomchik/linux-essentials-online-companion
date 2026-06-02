import { useState, useEffect } from "react";
import { BrainCircuit, Clock, Check, X, ChevronRight, RotateCcw, Trophy, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { CHAPTER_QUIZZES, PRACTICE_EXAM_1, PRACTICE_EXAM_2 } from "@/data/quizzes";
import type { Quiz } from "@/data/quizzes";

function QuizCard({ quiz, isPractice, onClick }: { quiz: Quiz; isPractice?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-5 rounded-xl border transition-all group ${
        isPractice
          ? "bg-purple-400/5 border-purple-400/20 hover:border-purple-400/40"
          : "bg-gray-900/50 border-gray-800 hover:border-purple-400/30"
      }`}
    >
      <div className="flex items-center gap-2 text-xs text-purple-400 mb-2">
        <BrainCircuit className="size-3.5" />
        {isPractice ? "Practice Exam" : `Chapter ${quiz.chapter}`}
      </div>
      <h3 className="font-semibold mb-2 group-hover:text-purple-400 transition-colors">{quiz.title}</h3>
      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span>{quiz.questions.length} questions</span>
        {quiz.timeLimit && (
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {quiz.timeLimit} min
          </span>
        )}
      </div>
    </button>
  );
}

function QuizRunner({ quiz, onBack }: { quiz: Quiz; onBack: () => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit ? quiz.timeLimit * 60 : null);

  const q = quiz.questions[currentQ];
  const selectedAnswer = answers[currentQ];
  const isCorrect = selectedAnswer === q.correctAnswer;

  // Timer
  useEffect(() => {
    if (!timeLeft || showResults) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === null || prev <= 0) {
          setShowResults(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, showResults]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const selectAnswer = (letter: string) => {
    if (showExplanation) return;
    setAnswers(prev => ({ ...prev, [currentQ]: letter }));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResults(true);
    }
  };

  const score = Object.entries(answers).filter(
    ([idx, ans]) => quiz.questions[parseInt(idx)]?.correctAnswer === ans
  ).length;

  if (showResults) {
    const pct = Math.round((score / quiz.questions.length) * 100);
    const passed = pct >= 60;
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <div className={`size-24 rounded-full mx-auto flex items-center justify-center mb-6 ${
            passed ? "bg-green-400/10 border-2 border-green-400" : "bg-red-400/10 border-2 border-red-400"
          }`}>
            <Trophy className={`size-12 ${passed ? "text-green-400" : "text-red-400"}`} />
          </div>
          <h2 className="text-3xl font-bold mb-2">{passed ? "🎉 Great Job!" : "Keep Studying!"}</h2>
          <p className="text-gray-400 mb-8">{quiz.title}</p>
          <div className="text-6xl font-bold mb-2">
            <span className={passed ? "text-green-400" : "text-red-400"}>{pct}%</span>
          </div>
          <p className="text-gray-500 mb-8">{score} out of {quiz.questions.length} correct</p>

          {/* Review answers */}
          <div className="text-left space-y-4 mb-8">
            {quiz.questions.map((question, i) => {
              const userAnswer = answers[i];
              const correct = userAnswer === question.correctAnswer;
              return (
                <div key={i} className={`p-4 rounded-lg border ${correct ? "border-green-400/20 bg-green-400/5" : "border-red-400/20 bg-red-400/5"}`}>
                  <div className="flex items-start gap-3">
                    {correct ? <Check className="size-5 text-green-400 mt-0.5" /> : <X className="size-5 text-red-400 mt-0.5" />}
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">Q{i + 1}: {question.question}</p>
                      {!correct && (
                        <p className="text-xs text-gray-500">
                          Your answer: {userAnswer || "none"} · Correct: {question.correctAnswer}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">{question.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => { setCurrentQ(0); setAnswers({}); setShowResults(false); setShowExplanation(false); setTimeLeft(quiz.timeLimit ? quiz.timeLimit * 60 : null); }}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-semibold transition-colors"
            >
              <RotateCcw className="size-4" />
              Retry
            </button>
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-700 hover:border-gray-600 text-gray-400 transition-colors"
            >
              <ArrowLeft className="size-4" />
              All Quizzes
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="text-sm text-gray-500 hover:text-purple-400 transition-colors">
            ← Back to Quizzes
          </button>
          {timeLeft !== null && (
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${timeLeft < 300 ? "bg-red-400/10 text-red-400" : "bg-gray-900 text-gray-400"}`}>
              <Clock className="size-4" />
              <span className="font-mono">{formatTime(timeLeft)}</span>
            </div>
          )}
        </div>

        <h2 className="text-lg font-semibold text-gray-400 mb-6">{quiz.title}</h2>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-sm text-gray-500">Question {currentQ + 1}/{quiz.questions.length}</span>
          <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-400 transition-all duration-300"
              style={{ width: `${((currentQ + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-6">{q.question}</h3>
          <div className="space-y-3">
            {q.options.map(opt => {
              const isSelected = selectedAnswer === opt.letter;
              const isRight = opt.letter === q.correctAnswer;
              let style = "bg-gray-900/50 border-gray-800 hover:border-purple-400/30";
              if (showExplanation) {
                if (isRight) style = "bg-green-400/10 border-green-400/50";
                else if (isSelected && !isRight) style = "bg-red-400/10 border-red-400/50";
              } else if (isSelected) {
                style = "bg-purple-400/10 border-purple-400/50";
              }
              return (
                <button
                  key={opt.letter}
                  onClick={() => selectAnswer(opt.letter)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${style}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`size-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      showExplanation && isRight
                        ? "bg-green-400 text-gray-950"
                        : showExplanation && isSelected && !isRight
                          ? "bg-red-400 text-gray-950"
                          : isSelected
                            ? "bg-purple-400 text-gray-950"
                            : "bg-gray-800 text-gray-400"
                    }`}>
                      {showExplanation && isRight ? <Check className="size-4" /> :
                       showExplanation && isSelected && !isRight ? <X className="size-4" /> :
                       opt.letter}
                    </div>
                    <span>{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className={`p-4 rounded-lg border mb-6 ${isCorrect ? "bg-green-400/5 border-green-400/20" : "bg-red-400/5 border-red-400/20"}`}>
            <p className={`font-semibold mb-1 ${isCorrect ? "text-green-400" : "text-red-400"}`}>
              {isCorrect ? "✓ Correct!" : `✗ Incorrect — Answer: ${q.correctAnswer}`}
            </p>
            <p className="text-sm text-gray-400">{q.explanation}</p>
          </div>
        )}

        {/* Next button */}
        {showExplanation && (
          <button
            onClick={nextQuestion}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-semibold transition-colors"
          >
            {currentQ < quiz.questions.length - 1 ? (
              <>Next Question <ChevronRight className="size-4" /></>
            ) : (
              <>See Results <Trophy className="size-4" /></>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export function QuizzesPage() {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);

  if (activeQuiz) {
    return <QuizRunner quiz={activeQuiz} onBack={() => setActiveQuiz(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BrainCircuit className="size-6 text-purple-400" />
            <h1 className="text-2xl font-bold">Quizzes & Practice Exams</h1>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        {/* Practice Exams */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2">
            <Trophy className="size-5" />
            Practice Exams (Timed)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <QuizCard quiz={PRACTICE_EXAM_1} isPractice onClick={() => setActiveQuiz(PRACTICE_EXAM_1)} />
            <QuizCard quiz={PRACTICE_EXAM_2} isPractice onClick={() => setActiveQuiz(PRACTICE_EXAM_2)} />
          </div>
        </div>

        {/* Chapter Quizzes */}
        <div>
          <h2 className="text-lg font-semibold text-gray-400 mb-4">Chapter Review Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHAPTER_QUIZZES.map(quiz => (
              <QuizCard key={quiz.id} quiz={quiz} onClick={() => setActiveQuiz(quiz)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
