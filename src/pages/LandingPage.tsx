import { motion } from "framer-motion";
import {
  BookOpen,
  Terminal,
  FlaskConical,
  BrainCircuit,

  BookMarked,
  AlertCircle,
  ChevronRight,
  Layers,
  Monitor,
} from "lucide-react";
import { Link } from "react-router-dom";
import { BOOK_TITLE, EXAM_CODE, AUTHOR, PUBLISHER } from "@/lib/constants";

const features = [
  { icon: Terminal, title: "Virtual Terminal", desc: "Practice Linux commands in a web-based terminal", href: "/terminal", color: "text-green-400" },
  { icon: FlaskConical, title: "Hands-On Labs", desc: "27 guided labs with step-by-step instructions", href: "/labs", color: "text-cyan-400" },
  { icon: BrainCircuit, title: "Quizzes", desc: "Chapter review questions and practice exams", href: "/quizzes", color: "text-purple-400" },
  { icon: Layers, title: "Flash Cards", desc: "Glossary terms and key concepts for quick review", href: "/flashcards", color: "text-yellow-400" },
  { icon: Monitor, title: "Cheat Sheets", desc: "Command quick reference organized by category", href: "/cheatsheets", color: "text-orange-400" },
  { icon: BookMarked, title: "Glossary", desc: "78 key terms with definitions and categories", href: "/glossary", color: "text-blue-400" },
  { icon: BookOpen, title: "Chapter Guide", desc: "Browse all 19 chapters with objectives and key terms", href: "/chapters", color: "text-emerald-400" },
  { icon: AlertCircle, title: "Report Errata", desc: "Found an error? Help us improve the book", href: "/errata", color: "text-red-400" },
];

const stats = [
  { label: "Chapters", value: "19" },
  { label: "Labs", value: "27" },
  { label: "Review Questions", value: "280+" },
  { label: "Glossary Terms", value: "78" },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Hero */}
      <div className="relative overflow-hidden">
        {/* Matrix-like background */}
        <div className="absolute inset-0 opacity-5">
          <div className="font-mono text-green-400 text-xs leading-tight whitespace-pre overflow-hidden h-full">
            {Array(50).fill("$ ls -la /etc/ | grep conf && cat /proc/cpuinfo | head -20 && chmod 755 script.sh && tar -czf backup.tar.gz /home/ ").join("\n")}
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-400/10 border border-green-400/20 text-green-400 text-sm mb-8">
              <Terminal className="size-4" />
              <span>Online Book Companion</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-4">
              <span className="text-green-400">{EXAM_CODE}</span>
            </h1>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-6">
              {BOOK_TITLE.replace(" 2026", "")}
              <span className="text-green-400"> 2026</span>
            </h2>
            <p className="text-xl text-gray-400 mb-2">
              By {AUTHOR} · {PUBLISHER}
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10">
              Your interactive study companion — practice in a real terminal, work through guided labs,
              test your knowledge with quizzes, and master every concept for the LPI Linux Essentials exam.
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-8 lg:gap-16 mb-12">
              {stats.map(s => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-green-400">{s.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/terminal"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-green-500 hover:bg-green-400 text-gray-950 font-semibold text-lg transition-colors"
              >
                <Terminal className="size-5" />
                Launch Terminal
              </Link>
              <Link
                to="/labs"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-gray-700 hover:border-green-400/50 text-gray-300 hover:text-green-400 font-semibold text-lg transition-colors"
              >
                <FlaskConical className="size-5" />
                Start a Lab
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-2xl font-bold text-center mb-12">
          Everything You Need to <span className="text-green-400">Pass the Exam</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to={f.href}
                className="block p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-green-400/30 transition-all hover:bg-gray-900/80 group h-full"
              >
                <f.icon className={`size-8 ${f.color} mb-4`} />
                <h4 className="font-semibold text-lg mb-2 group-hover:text-green-400 transition-colors">
                  {f.title}
                </h4>
                <p className="text-sm text-gray-500">{f.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-sm text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Open</span>
                  <ChevronRight className="size-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 {AUTHOR} · {PUBLISHER}</p>
          <p>
            Official companion for{" "}
            <a href="https://erictomchik.com/companions" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline">
              {BOOK_TITLE}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
