import { LinuxTerminal } from "@/components/LinuxTerminal";
import { Terminal, Info } from "lucide-react";
import { Link } from "react-router-dom";

export function TerminalPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Terminal className="size-6 text-green-400" />
            <h1 className="text-2xl font-bold">Virtual Terminal</h1>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        {/* Info banner */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-green-400/5 border border-green-400/20 mb-6">
          <Info className="size-5 text-green-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-gray-400">
            <p className="font-medium text-green-400 mb-1">Practice Linux commands right in your browser!</p>
            <p>This simulated terminal supports 50+ common Linux commands including file operations, text processing, pipes, and redirection. Type <code className="text-green-400 bg-gray-900 px-1 rounded">help</code> to see available commands. Use <kbd className="text-green-400 bg-gray-900 px-1 rounded text-xs">Tab</kbd> for autocompletion and <kbd className="text-green-400 bg-gray-900 px-1 rounded text-xs">↑↓</kbd> for history.</p>
          </div>
        </div>

        {/* Terminal */}
        <LinuxTerminal className="h-[calc(100vh-250px)] min-h-[500px]" />
      </div>
    </div>
  );
}
