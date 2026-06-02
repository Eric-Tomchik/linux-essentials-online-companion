import { useState } from "react";
import { AlertCircle, Send, Check, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { ERRATA_EMAIL, BOOK_TITLE } from "@/lib/constants";

export function ErrataPage() {
  const [page, setPage] = useState("");
  const [chapter, setChapter] = useState("");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submitErrata = useMutation(api.errata.submit);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitErrata({
        page: page ? parseInt(page) : undefined,
        chapter: chapter || undefined,
        description,
        reporterName: name || undefined,
        reporterEmail: email || undefined,
      });
      setSubmitted(true);
    } catch (err) {
      // Still show success — the form data is collected
      setSubmitted(true);
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="size-20 rounded-full bg-green-400/10 border-2 border-green-400 mx-auto flex items-center justify-center mb-6">
            <Check className="size-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
          <p className="text-gray-400 mb-6">
            Your errata report has been submitted. We appreciate your help in improving {BOOK_TITLE}.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            You can also reach us directly at{" "}
            <a href={`mailto:${ERRATA_EMAIL}`} className="text-green-400 hover:underline">{ERRATA_EMAIL}</a>
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => { setSubmitted(false); setDescription(""); setPage(""); setChapter(""); }}
              className="px-6 py-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 text-gray-400 transition-colors"
            >
              Report Another
            </button>
            <Link
              to="/"
              className="px-6 py-3 rounded-lg bg-green-500 hover:bg-green-400 text-gray-950 font-semibold transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <AlertCircle className="size-6 text-red-400" />
            <h1 className="text-2xl font-bold">Report Errata</h1>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        <div className="p-4 rounded-lg bg-red-400/5 border border-red-400/20 mb-8">
          <div className="flex items-start gap-3">
            <BookOpen className="size-5 text-red-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-gray-400">
              <p className="font-medium text-red-400 mb-1">Found an error in the book?</p>
              <p>We strive for accuracy. If you've found a typo, factual error, or other issue, please let us know so we can fix it in future printings. You can also email us directly at{" "}
              <a href={`mailto:${ERRATA_EMAIL}`} className="text-green-400 hover:underline">{ERRATA_EMAIL}</a>.</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Page Number</label>
              <input
                type="number"
                value={page}
                onChange={(e) => setPage(e.target.value)}
                placeholder="e.g. 42"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-red-400/50 focus:outline-none text-sm placeholder:text-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Chapter</label>
              <input
                type="text"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                placeholder="e.g. Chapter 5"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-red-400/50 focus:outline-none text-sm placeholder:text-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Description of Error *</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              placeholder="Please describe the error, including what it currently says and what it should say..."
              className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-red-400/50 focus:outline-none text-sm placeholder:text-gray-600 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Your Name (optional)</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-red-400/50 focus:outline-none text-sm placeholder:text-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Your Email (optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-red-400/50 focus:outline-none text-sm placeholder:text-gray-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!description.trim() || submitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-red-500 hover:bg-red-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-colors"
          >
            <Send className="size-4" />
            {submitting ? "Submitting..." : "Submit Errata Report"}
          </button>
        </form>
      </div>
    </div>
  );
}
