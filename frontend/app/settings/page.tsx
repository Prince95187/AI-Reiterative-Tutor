"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";
import ApiKeySettings from "@/components/ApiKeySettings";
import { Settings as SettingsIcon, Info } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/auth/login");
    }
  }, []);

  return (
    <div className="flex h-screen bg-[#0a0a0f] overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="relative z-10 max-w-2xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-poppins font-bold text-3xl text-white flex items-center gap-2">
              <SettingsIcon className="w-7 h-7 text-indigo-400" />
              Settings
            </h1>
            <p className="text-slate-400 mt-1">
              Configure your API keys and preferences.
            </p>
          </div>

          {/* Info banner */}
          <div className="glass border border-cyan-500/20 rounded-2xl p-4 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-slate-300">
              <p className="font-medium text-cyan-400 mb-1">
                How API keys work
              </p>
              <p className="text-slate-400">
                Your API keys are stored in your browser&apos;s localStorage and
                sent as request headers (
                <code className="text-cyan-400 text-xs">X-OpenAI-Key</code>,{" "}
                <code className="text-cyan-400 text-xs">X-Google-Key</code>,{" "}
                <code className="text-cyan-400 text-xs">X-ElevenLabs-Key</code>
                ) with each API request. The backend uses your key if provided,
                otherwise falls back to server environment variables.
              </p>
            </div>
          </div>

          {/* API Keys form */}
          <div className="glass rounded-3xl p-6">
            <ApiKeySettings />
          </div>

          {/* Privacy note */}
          <p className="text-center text-slate-600 text-xs mt-6">
            🔒 Keys are stored only in your browser. We never store or log them.
          </p>
        </div>
      </main>
    </div>
  );
}
