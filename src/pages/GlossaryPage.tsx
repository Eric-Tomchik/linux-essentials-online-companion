import { useState, useMemo } from "react";
import { BookMarked, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { GLOSSARY, GLOSSARY_CATEGORIES } from "@/data/glossary";

export function GlossaryPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = useMemo(() => {
    return GLOSSARY.filter(term => {
      const matchSearch = !search ||
        term.term.toLowerCase().includes(search.toLowerCase()) ||
        term.definition.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === "all" || term.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BookMarked className="size-6 text-blue-400" />
            <h1 className="text-2xl font-bold">Glossary</h1>
            <span className="text-sm text-gray-500 bg-gray-900 px-3 py-1 rounded-full">{GLOSSARY.length} terms</span>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search glossary..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-blue-400/50 focus:outline-none text-sm placeholder:text-gray-600"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <Filter className="size-4 text-gray-500" />
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
              selectedCategory === "all" ? "bg-blue-400/10 text-blue-400 border border-blue-400/30" : "bg-gray-900 text-gray-500 border border-gray-800"
            }`}
          >
            All ({GLOSSARY.length})
          </button>
          {GLOSSARY_CATEGORIES.map(cat => {
            const count = GLOSSARY.filter(g => g.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                  selectedCategory === cat ? "bg-blue-400/10 text-blue-400 border border-blue-400/30" : "bg-gray-900 text-gray-500 border border-gray-800"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Terms */}
        <div className="space-y-3">
          {filtered.map(term => (
            <div key={term.term} className="p-4 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-blue-400/20 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-blue-400 mb-1">{term.term}</h3>
                  <p className="text-sm text-gray-400">{term.definition}</p>
                </div>
                {term.category && (
                  <span className="text-xs text-gray-600 bg-gray-900 px-2 py-1 rounded flex-shrink-0">
                    {term.category}
                  </span>
                )}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center text-gray-500 py-16">No terms match your search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
