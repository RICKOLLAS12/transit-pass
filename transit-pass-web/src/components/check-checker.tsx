"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";

interface CheckCheckerProps {
  variant?: "dark" | "light";
}

export function CheckChecker({ variant = "dark" }: CheckCheckerProps) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const num = value.trim().toUpperCase();
    if (!num) return;

    if (!/^TRP-\d{4}-\d{5}$/.test(num)) {
      setError("Format invalide. Exemple : TRP-2026-00001");
      return;
    }

    setError("");
    setLoading(true);
    router.push(`/check/${num}`);
  }

  const isLight = variant === "light";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className={`flex gap-2 rounded-lg p-1.5 ${
        isLight
          ? "bg-white border border-slate-200 shadow-sm"
          : "bg-white/10 backdrop-blur border border-white/20"
      }`}>
        <input
          type="text"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(""); }}
          placeholder="Entrez votre numéro de déclaration..."
          className={`flex-1 bg-transparent px-4 py-2.5 text-sm outline-none ${
            isLight
              ? "text-slate-900 placeholder-slate-400"
              : "text-white placeholder-white/40"
          }`}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold text-sm px-5 py-2.5 rounded-md transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          Vérifier
        </button>
      </div>
      {error && <p className="mt-2 text-red-500 text-sm px-1">{error}</p>}
    </form>
  );
}
