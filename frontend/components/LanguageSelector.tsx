"use client";

import { INDIAN_LANGUAGES, type Language } from "@/lib/languages";
import { Globe2 } from "lucide-react";

interface LanguageSelectorProps {
  value: string;
  onChange: (iso: string) => void;
  className?: string;
}

export default function LanguageSelector({
  value,
  onChange,
  className,
}: LanguageSelectorProps) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <Globe2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
      >
        {INDIAN_LANGUAGES.map((lang: Language) => (
          <option
            key={lang.iso}
            value={lang.iso}
            className="bg-[#0d0d1a] text-white"
          >
            {lang.native} — {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
}
