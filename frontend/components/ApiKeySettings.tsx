"use client";

import { useState, useEffect } from "react";
import { Save, Key, Eye, EyeOff, CheckCircle2 } from "lucide-react";

interface ApiKeyField {
  key: string;
  label: string;
  placeholder: string;
  required: boolean;
  description: string;
}

const FIELDS: ApiKeyField[] = [
  {
    key: "api_key_openai",
    label: "OpenAI API Key",
    placeholder: "sk-...",
    required: true,
    description: "Required for GPT-4 lesson generation and Whisper voice transcription.",
  },
  {
    key: "api_key_google",
    label: "Google Translate API Key",
    placeholder: "AIza...",
    required: false,
    description: "Required for translating lessons into Indian languages.",
  },
  {
    key: "api_key_elevenlabs",
    label: "ElevenLabs API Key",
    placeholder: "your-key-here",
    required: false,
    description: "Optional. Premium voice synthesis for higher quality narration.",
  },
];

export default function ApiKeySettings() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [show, setShow] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const loaded: Record<string, string> = {};
    FIELDS.forEach((f) => {
      loaded[f.key] = localStorage.getItem(f.key) || "";
    });
    setValues(loaded);
  }, []);

  function handleSave() {
    FIELDS.forEach((f) => {
      if (values[f.key]) {
        localStorage.setItem(f.key, values[f.key]);
      } else {
        localStorage.removeItem(f.key);
      }
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-poppins font-bold text-xl text-white flex items-center gap-2">
          <Key className="w-5 h-5 text-indigo-400" />
          API Keys
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Your keys are stored locally in your browser and never sent to our servers.
          They are sent directly to the AI services via secure request headers.
        </p>
      </div>

      <div className="space-y-4">
        {FIELDS.map((field) => (
          <div key={field.key} className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-semibold text-white">
                {field.label}
                {field.required && (
                  <span className="text-red-400 ml-1">*</span>
                )}
              </label>
              {values[field.key] && (
                <span className="text-xs text-green-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Set
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mb-3">{field.description}</p>
            <div className="relative">
              <input
                type={show[field.key] ? "text" : "password"}
                value={values[field.key] || ""}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [field.key]: e.target.value }))
                }
                placeholder={field.placeholder}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 pr-10 transition-colors font-mono"
              />
              <button
                type="button"
                onClick={() =>
                  setShow((s) => ({ ...s, [field.key]: !s[field.key] }))
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {show[field.key] ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25"
      >
        {saved ? (
          <>
            <CheckCircle2 className="w-4 h-4" />
            Saved!
          </>
        ) : (
          <>
            <Save className="w-4 h-4" />
            Save API Keys
          </>
        )}
      </button>
    </div>
  );
}
