import { useState } from "react";
import { FlaskConical, ChevronRight, Play, Check, RotateCcw, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { LABS } from "@/data/labs";
import type { Lab } from "@/data/labs";
import { LinuxTerminal } from "@/components/LinuxTerminal";

function LabCard({ lab, onClick }: { lab: Lab; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-left p-5 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-cyan-400/30 transition-all group"
    >
      <div className="flex items-center gap-2 text-xs text-cyan-400 mb-2">
        <FlaskConical className="size-3.5" />
        Chapter {lab.chapter}
      </div>
      <h3 className="font-semibold text-lg mb-2 group-hover:text-cyan-400 transition-colors">{lab.title}</h3>
      <p className="text-sm text-gray-500 mb-3">{lab.objective}</p>
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Play className="size-3.5" />
        {lab.steps.length} steps
        <ChevronRight className="size-4 ml-auto opacity-0 group-hover:opacity-100 text-cyan-400 transition-opacity" />
      </div>
    </button>
  );
}

function LabRunner({ lab, onBack }: { lab: Lab; onBack: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const markComplete = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (currentStep < lab.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <button onClick={onBack} className="text-sm text-gray-500 hover:text-cyan-400 transition-colors mb-2">
              ← Back to Labs
            </button>
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <FlaskConical className="size-6 text-cyan-400" />
              {lab.title}
            </h1>
            <p className="text-gray-500 mt-1">{lab.objective}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lab instructions */}
          <div className="space-y-4">
            {/* Progress */}
            <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-900 border border-gray-800">
              <div className="text-sm text-gray-400">
                Step {currentStep + 1} of {lab.steps.length}
              </div>
              <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden ml-4">
                <div
                  className="h-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${(completedSteps.size / lab.steps.length) * 100}%` }}
                />
              </div>
              <span className="text-sm text-cyan-400">{completedSteps.size}/{lab.steps.length}</span>
            </div>

            {/* Step cards */}
            <div className="space-y-3 max-h-[calc(100vh-350px)] overflow-y-auto pr-2">
              {lab.steps.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentStep(i)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    i === currentStep
                      ? "bg-cyan-400/10 border-cyan-400/30"
                      : completedSteps.has(i)
                        ? "bg-green-400/5 border-green-400/20"
                        : "bg-gray-900/50 border-gray-800 hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`size-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${
                      completedSteps.has(i)
                        ? "bg-green-400 text-gray-950"
                        : i === currentStep
                          ? "bg-cyan-400 text-gray-950"
                          : "bg-gray-800 text-gray-500"
                    }`}>
                      {completedSteps.has(i) ? <Check className="size-3.5" /> : i + 1}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${i === currentStep ? "text-cyan-400" : "text-gray-300"}`}>
                        {s.instruction}
                      </p>
                      {s.command && (
                        <code className="block mt-2 text-sm bg-gray-950 text-green-400 px-3 py-1.5 rounded font-mono">
                          $ {s.command}
                        </code>
                      )}
                      {s.expectedOutput && i === currentStep && (
                        <p className="text-xs text-gray-600 mt-2">Expected: {s.expectedOutput}</p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                onClick={markComplete}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-semibold transition-colors"
              >
                <Check className="size-4" />
                {currentStep < lab.steps.length - 1 ? "Mark Complete & Next" : "Complete Lab!"}
              </button>
              <button
                onClick={() => { setCompletedSteps(new Set()); setCurrentStep(0); }}
                className="px-4 py-3 rounded-lg border border-gray-700 hover:border-gray-600 text-gray-400 transition-colors"
              >
                <RotateCcw className="size-4" />
              </button>
            </div>
          </div>

          {/* Terminal */}
          <div className="lg:sticky lg:top-8">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="size-4 text-green-400" />
              <span className="text-sm text-gray-400">Practice Terminal</span>
            </div>
            <LinuxTerminal className="h-[calc(100vh-280px)] min-h-[400px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LabsPage() {
  const [activeLab, setActiveLab] = useState<Lab | null>(null);

  if (activeLab) {
    return <LabRunner lab={activeLab} onBack={() => setActiveLab(null)} />;
  }

  // Group by chapter
  const grouped = LABS.reduce((acc, lab) => {
    const ch = lab.chapter;
    if (!acc[ch]) acc[ch] = [];
    acc[ch].push(lab);
    return acc;
  }, {} as Record<number, Lab[]>);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <FlaskConical className="size-6 text-cyan-400" />
            <h1 className="text-2xl font-bold">Hands-On Labs</h1>
            <span className="text-sm text-gray-500 bg-gray-900 px-3 py-1 rounded-full">{LABS.length} labs</span>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        <div className="space-y-10">
          {Object.entries(grouped).sort(([a], [b]) => Number(a) - Number(b)).map(([chapter, labs]) => (
            <div key={chapter}>
              <h2 className="text-lg font-semibold text-gray-400 mb-4">Chapter {chapter}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {labs.map(lab => (
                  <LabCard key={lab.id} lab={lab} onClick={() => setActiveLab(lab)} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
