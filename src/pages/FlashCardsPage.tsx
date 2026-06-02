import { useState, useMemo } from "react";
import { Layers, RotateCcw, ChevronLeft, ChevronRight, Shuffle, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { GLOSSARY, GLOSSARY_CATEGORIES } from "@/data/glossary";
import { CHAPTERS } from "@/data/chapters";
import { motion, AnimatePresence } from "framer-motion";

type CardSet = "glossary" | "keyterms";

export function FlashCardsPage() {
  const [cardSet, setCardSet] = useState<CardSet>("glossary");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedChapter, setSelectedChapter] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  const glossaryCards = useMemo(() => {
    let cards = [...GLOSSARY];
    if (selectedCategory !== "all") {
      cards = cards.filter(c => c.category === selectedCategory);
    }
    if (shuffled) {
      cards = [...cards].sort(() => Math.random() - 0.5);
    }
    return cards;
  }, [selectedCategory, shuffled]);

  const keyTermCards = useMemo(() => {
    const chapter = CHAPTERS.find(c => c.number === selectedChapter);
    if (!chapter) return CHAPTERS.flatMap(c => c.keyTerms.map(t => ({ term: t, chapter: c.number, chapterTitle: c.title })));
    return chapter.keyTerms.map(t => ({ term: t, chapter: chapter.number, chapterTitle: chapter.title }));
  }, [selectedChapter]);

  const cards: { front: string; back: string }[] = useMemo(() => {
    if (cardSet === "glossary") {
      return glossaryCards.map(c => ({
        front: c.term,
        back: c.definition + (c.category ? `\n\n📂 ${c.category}` : ""),
      }));
    }
    return keyTermCards.map(c => ({
      front: c.term,
      back: `Key term from Chapter ${c.chapter}: ${c.chapterTitle}`,
    }));
  }, [cardSet, glossaryCards, keyTermCards]);

  const card = cards[currentIndex];

  const next = () => { setFlipped(false); setCurrentIndex(prev => Math.min(prev + 1, cards.length - 1)); };
  const prev = () => { setFlipped(false); setCurrentIndex(prev => Math.max(prev - 1, 0)); };
  const toggleShuffle = () => { setShuffled(!shuffled); setCurrentIndex(0); setFlipped(false); };
  const reset = () => { setCurrentIndex(0); setFlipped(false); };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Layers className="size-6 text-yellow-400" />
            <h1 className="text-2xl font-bold">Flash Cards</h1>
            <span className="text-sm text-gray-500 bg-gray-900 px-3 py-1 rounded-full">{cards.length} cards</span>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        {/* Card Set Toggle */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => { setCardSet("glossary"); setCurrentIndex(0); setFlipped(false); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              cardSet === "glossary" ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/30" : "bg-gray-900 text-gray-500 border border-gray-800"
            }`}
          >
            📖 Glossary Terms
          </button>
          <button
            onClick={() => { setCardSet("keyterms"); setCurrentIndex(0); setFlipped(false); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              cardSet === "keyterms" ? "bg-yellow-400/10 text-yellow-400 border border-yellow-400/30" : "bg-gray-900 text-gray-500 border border-gray-800"
            }`}
          >
            🔑 Chapter Key Terms
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          <Filter className="size-4 text-gray-500" />
          {cardSet === "glossary" ? (
            <>
              <button
                onClick={() => { setSelectedCategory("all"); setCurrentIndex(0); }}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${selectedCategory === "all" ? "bg-yellow-400/10 text-yellow-400" : "bg-gray-900 text-gray-500"}`}
              >
                All
              </button>
              {GLOSSARY_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); }}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${selectedCategory === cat ? "bg-yellow-400/10 text-yellow-400" : "bg-gray-900 text-gray-500"}`}
                >
                  {cat}
                </button>
              ))}
            </>
          ) : (
            <>
              <button
                onClick={() => { setSelectedChapter(0); setCurrentIndex(0); }}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${selectedChapter === 0 ? "bg-yellow-400/10 text-yellow-400" : "bg-gray-900 text-gray-500"}`}
              >
                All Chapters
              </button>
              {CHAPTERS.map(ch => (
                <button
                  key={ch.number}
                  onClick={() => { setSelectedChapter(ch.number); setCurrentIndex(0); }}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${selectedChapter === ch.number ? "bg-yellow-400/10 text-yellow-400" : "bg-gray-900 text-gray-500"}`}
                >
                  Ch {ch.number}
                </button>
              ))}
            </>
          )}
        </div>

        {/* Card */}
        {card ? (
          <>
            <div className="flex justify-center mb-6">
              <button
                onClick={() => setFlipped(!flipped)}
                className="w-full max-w-lg h-64 perspective-1000"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentIndex}-${flipped}`}
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-full h-full rounded-2xl border-2 flex items-center justify-center p-8 ${
                      flipped
                        ? "bg-yellow-400/5 border-yellow-400/30"
                        : "bg-gray-900 border-gray-700"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-4">
                        {flipped ? "DEFINITION" : "TERM"} · Click to flip
                      </div>
                      <p className={`whitespace-pre-wrap ${flipped ? "text-lg text-gray-300" : "text-2xl font-bold text-yellow-400"}`}>
                        {flipped ? card.back : card.front}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <span className="text-sm text-gray-500 w-20 text-center">
                {currentIndex + 1} / {cards.length}
              </span>
              <button
                onClick={next}
                disabled={currentIndex >= cards.length - 1}
                className="p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 disabled:opacity-30 transition-colors"
              >
                <ChevronRight className="size-5" />
              </button>
              <div className="w-px h-8 bg-gray-800 mx-2" />
              <button onClick={toggleShuffle} className={`p-3 rounded-lg border transition-colors ${shuffled ? "bg-yellow-400/10 border-yellow-400/30 text-yellow-400" : "bg-gray-900 border-gray-800 text-gray-500"}`}>
                <Shuffle className="size-5" />
              </button>
              <button onClick={reset} className="p-3 rounded-lg bg-gray-900 border border-gray-800 text-gray-500 hover:text-yellow-400 transition-colors">
                <RotateCcw className="size-5" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="max-w-lg mx-auto mt-6">
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-400 transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="text-center text-gray-500 py-20">No cards available for this filter.</div>
        )}
      </div>
    </div>
  );
}
