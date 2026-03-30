"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUser, isAuthenticated } from "@/lib/auth";
import { modulesApi, progressApi, type Module } from "@/lib/api";
import Sidebar from "@/components/Sidebar";
import ModuleCard from "@/components/ModuleCard";
import XpBadge from "@/components/XpBadge";
import ProgressBar from "@/components/ProgressBar";
import LanguageSelector from "@/components/LanguageSelector";
import {
  BookOpen,
  Plus,
  Loader2,
  Sparkles,
  Target,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

const LEARNING_STYLES = [
  { value: "visual", label: "Visual" },
  { value: "auditory", label: "Auditory" },
  { value: "reading", label: "Reading/Writing" },
  { value: "kinesthetic", label: "Kinesthetic" },
];

export default function DashboardPage() {
  const router = useRouter();
  const user = getUser();

  const [modules, setModules] = useState<Module[]>([]);
  const [progress, setProgress] = useState<{
    xp: number;
    completed_modules: number;
    weak_topics: string[];
    overall_score: number;
  } | null>(null);
  const [loadingModules, setLoadingModules] = useState(true);

  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState(user?.language || "hi");
  const [style, setStyle] = useState("visual");
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/auth/login");
      return;
    }
    loadData();
  }, []);

  async function loadData() {
    if (!user) return;
    try {
      const [mods, prog] = await Promise.all([
        modulesApi.listByUser(user.id),
        progressApi.get(user.id),
      ]);
      setModules(Array.isArray(mods) ? mods : []);
      setProgress(prog);
    } catch {
      setModules([]);
    } finally {
      setLoadingModules(false);
    }
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setGenerating(true);
    setGenError("");
    try {
      const res = await modulesApi.generate({
        topic,
        language,
        learning_style: style,
        user_id: user?.id,
      });
      const newMods = res.modules || [];
      setModules((m) => [...newMods, ...m]);
      setTopic("");
      if (newMods.length > 0) {
        router.push(`/learn/${newMods[0].id}`);
      }
    } catch (err) {
      setGenError(
        err instanceof Error
          ? err.message
          : "Failed to generate. Check your OpenAI key in Settings."
      );
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="flex h-screen bg-[#0a0a0f] overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Background orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="orb orb-indigo w-96 h-96 top-0 right-0 opacity-10" />
          <div className="orb orb-violet w-64 h-64 bottom-0 left-1/4 opacity-10" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-poppins font-bold text-3xl text-white">
                Welcome back, {user?.name?.split(" ")[0]} 👋
              </h1>
              <p className="text-slate-400 mt-1">
                What do you want to learn today?
              </p>
            </div>
            {user && <XpBadge xp={user.xp_points} size="lg" />}
          </div>

          {/* Stats */}
          {progress && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                {
                  label: "XP Points",
                  value: progress.xp,
                  icon: Sparkles,
                  color: "text-yellow-400",
                  bg: "bg-yellow-500/10",
                },
                {
                  label: "Modules Done",
                  value: progress.completed_modules,
                  icon: BookOpen,
                  color: "text-green-400",
                  bg: "bg-green-500/10",
                },
                {
                  label: "Overall Score",
                  value: `${progress.overall_score}%`,
                  icon: TrendingUp,
                  color: "text-blue-400",
                  bg: "bg-blue-500/10",
                },
                {
                  label: "Weak Areas",
                  value: progress.weak_topics?.length || 0,
                  icon: Target,
                  color: "text-orange-400",
                  bg: "bg-orange-500/10",
                },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-4">
                  <div
                    className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center mb-2`}
                  >
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className="text-xl font-poppins font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Overall progress bar */}
          {progress && (
            <div className="glass rounded-2xl p-5 mb-8">
              <ProgressBar
                value={progress.overall_score}
                label="Overall Progress"
                size="lg"
              />
              {progress.weak_topics?.length > 0 && (
                <div className="flex items-start gap-2 mt-4 text-sm text-orange-400">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Weak areas: {progress.weak_topics.join(", ")}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Generate new module */}
          <div className="glass rounded-3xl p-6 mb-8">
            <h2 className="font-poppins font-semibold text-white text-lg mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-indigo-400" />
              Generate New Learning Module
            </h2>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter a topic (e.g., Quantum Mechanics, Python OOP, Indian History...)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <LanguageSelector value={language} onChange={setLanguage} />
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="bg-[#0d0d1a] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  {LEARNING_STYLES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label} Learning
                    </option>
                  ))}
                </select>
              </div>

              {genError && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
                  {genError}
                </div>
              )}

              <button
                type="submit"
                disabled={generating || !topic.trim()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating with AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Module
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Modules list */}
          <div>
            <h2 className="font-poppins font-semibold text-white text-lg mb-4">
              Your Modules ({modules.length})
            </h2>

            {loadingModules ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              </div>
            ) : modules.length === 0 ? (
              <div className="glass rounded-3xl p-12 text-center">
                <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">
                  No modules yet
                </h3>
                <p className="text-slate-400 text-sm">
                  Generate your first learning module above!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((mod) => (
                  <ModuleCard key={mod.id} module={mod} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
