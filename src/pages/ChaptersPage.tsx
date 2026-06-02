import { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Target, Key } from "lucide-react";
import { Link } from "react-router-dom";
import { CHAPTERS, PARTS } from "@/data/chapters";
import type { Chapter } from "@/data/chapters";

function ChapterCard({ chapter }: { chapter: Chapter }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg bg-gray-900/50 border border-gray-800 hover:border-emerald-400/20 transition-colors overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-5 flex items-start gap-4"
      >
        <div className="size-10 rounded-lg bg-emerald-400/10 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0">
          {chapter.number}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold mb-1">{chapter.title}</h3>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Target className="size-3" />{chapter.objectives.length} objectives</span>
            <span className="flex items-center gap-1"><Key className="size-3" />{chapter.keyTerms.length} key terms</span>
          </div>
        </div>
        {expanded ? <ChevronUp className="size-5 text-gray-500" /> : <ChevronDown className="size-5 text-gray-500" />}
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-0 border-t border-gray-800">
          {/* Objectives */}
          <div className="mt-4 mb-4">
            <h4 className="text-sm font-semibold text-emerald-400 flex items-center gap-2 mb-2">
              <Target className="size-4" /> Learning Objectives
            </h4>
            <ul className="space-y-1.5">
              {chapter.objectives.map((obj, i) => (
                <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                  <span className="text-emerald-400/50 mt-0.5">•</span>
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Terms */}
          <div>
            <h4 className="text-sm font-semibold text-yellow-400 flex items-center gap-2 mb-2">
              <Key className="size-4" /> Key Terms
            </h4>
            <div className="flex flex-wrap gap-2">
              {chapter.keyTerms.map(term => (
                <span key={term} className="text-xs bg-gray-900 text-gray-400 px-2.5 py-1 rounded-full border border-gray-800">
                  {term}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ChaptersPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BookOpen className="size-6 text-emerald-400" />
            <h1 className="text-2xl font-bold">Chapter Guide</h1>
            <span className="text-sm text-gray-500 bg-gray-900 px-3 py-1 rounded-full">{CHAPTERS.length} chapters</span>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        {PARTS.map(part => {
          const partChapters = CHAPTERS.filter(c => c.part === part.number);
          return (
            <div key={part.number} className="mb-10">
              <div className="mb-4 p-4 rounded-lg bg-emerald-400/5 border border-emerald-400/10">
                <h2 className="text-lg font-bold text-emerald-400">
                  Part {part.number}: {part.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">{part.description}</p>
              </div>
              <div className="space-y-3">
                {partChapters.map(ch => (
                  <ChapterCard key={ch.number} chapter={ch} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
