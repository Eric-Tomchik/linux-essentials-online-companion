import { useState } from "react";
import { Monitor, Search, Copy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { COMMAND_REFERENCE } from "@/data/commands";
import type { CommandCategory } from "@/data/commands";

function CommandRow({ cmd }: { cmd: { command: string; purpose: string; options: string; example?: string } }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(cmd.example || cmd.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <tr className="border-b border-gray-800/50 hover:bg-gray-900/50 group">
      <td className="py-3 px-4">
        <code className="text-green-400 font-mono text-sm font-semibold">{cmd.command}</code>
      </td>
      <td className="py-3 px-4 text-sm text-gray-300">{cmd.purpose}</td>
      <td className="py-3 px-4 text-sm text-gray-500 font-mono">{cmd.options}</td>
      <td className="py-3 px-4">
        {cmd.example && (
          <div className="flex items-center gap-2">
            <code className="text-xs text-orange-400 font-mono bg-gray-900 px-2 py-1 rounded">{cmd.example}</code>
            <button onClick={copy} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-green-400">
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}

function CategorySection({ category }: { category: CommandCategory }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="mb-8">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-3 mb-4 group"
      >
        <span className="text-2xl">{category.icon}</span>
        <h2 className="text-xl font-bold group-hover:text-green-400 transition-colors">{category.name}</h2>
        <span className="text-sm text-gray-500 bg-gray-900 px-2 py-0.5 rounded-full">{category.commands.length}</span>
      </button>
      {expanded && (
        <div className="overflow-x-auto rounded-lg border border-gray-800">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-900/80 text-left text-xs text-gray-500 uppercase tracking-wider">
                <th className="py-2.5 px-4 font-medium">Command</th>
                <th className="py-2.5 px-4 font-medium">Purpose</th>
                <th className="py-2.5 px-4 font-medium">Options</th>
                <th className="py-2.5 px-4 font-medium">Example</th>
              </tr>
            </thead>
            <tbody>
              {category.commands.map(cmd => (
                <CommandRow key={cmd.command} cmd={cmd} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function CheatSheetsPage() {
  const [search, setSearch] = useState("");

  const filtered = search
    ? COMMAND_REFERENCE.map(cat => ({
        ...cat,
        commands: cat.commands.filter(
          c => c.command.toLowerCase().includes(search.toLowerCase()) ||
               c.purpose.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter(cat => cat.commands.length > 0)
    : COMMAND_REFERENCE;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Monitor className="size-6 text-orange-400" />
            <h1 className="text-2xl font-bold">Command Cheat Sheets</h1>
          </div>
          <Link to="/" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
            ← Back to Home
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search commands..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-900 border border-gray-800 focus:border-orange-400/50 focus:outline-none text-sm placeholder:text-gray-600"
          />
        </div>

        {/* Quick jump */}
        <div className="flex flex-wrap gap-2 mb-8">
          {COMMAND_REFERENCE.map(cat => (
            <a
              key={cat.name}
              href={`#${cat.name.replace(/\s+/g, "-")}`}
              className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 hover:border-orange-400/30 text-sm text-gray-400 hover:text-orange-400 transition-colors"
            >
              {cat.icon} {cat.name}
            </a>
          ))}
        </div>

        {/* Categories */}
        {filtered.map(cat => (
          <div key={cat.name} id={cat.name.replace(/\s+/g, "-")}>
            <CategorySection category={cat} />
          </div>
        ))}
      </div>
    </div>
  );
}
