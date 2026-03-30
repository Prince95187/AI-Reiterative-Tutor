"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { modulesApi, type Module } from "@/lib/api";
import Sidebar from "@/components/Sidebar";
import SlideViewer from "@/components/SlideViewer";
import ChatWidget from "@/components/ChatWidget";
import EvaluationModal from "@/components/EvaluationModal";
import { Loader2, BookOpen, ArrowLeft, ClipboardList } from "lucide-react";
import Link from "next/link";

export default function LearnPage() {
  const router = useRouter();
  const params = useParams();
  const topicId = params.topicId as string;

  const [module, setModule] = useState<Module | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showEval, setShowEval] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/auth/login");
      return;
    }
    loadModule();
  }, [topicId]);

  async function loadModule() {
    try {
      const mod = await modulesApi.getDetail(parseInt(topicId));
      setModule(mod);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load module");
    } finally {
      setLoading(false);
    }
  }

  function handleModuleComplete() {
    setShowEval(true);
  }

  function handleNextModule() {
    setShowEval(false);
    router.push("/dashboard");
  }

  return (
    <div className="flex h-screen bg-[#0a0a0f] overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-8 h-full flex flex-col">
          {/* Back nav */}
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            {module && (
              <button
                onClick={() => setShowEval(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-sm transition-colors"
              >
                <ClipboardList className="w-4 h-4" />
                Take Evaluation
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-10 h-10 text-indigo-400 animate-spin mx-auto mb-4" />
                <p className="text-slate-400">Loading module...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center glass rounded-3xl p-10">
                <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">
                  Module not found
                </h3>
                <p className="text-slate-400 text-sm mb-4">{error}</p>
                <Link
                  href="/dashboard"
                  className="text-indigo-400 hover:text-indigo-300 text-sm"
                >
                  Go back to dashboard
                </Link>
              </div>
            </div>
          ) : module ? (
            <div className="flex-1 flex flex-col">
              {/* Module header */}
              <div className="mb-6">
                <h1 className="font-poppins font-bold text-2xl md:text-3xl text-white">
                  {module.title}
                </h1>
                <p className="text-slate-400 mt-1 text-sm">
                  {module.description}
                </p>
              </div>

              {/* Slide viewer */}
              <div className="flex-1">
                {module.slides && module.slides.length > 0 ? (
                  <SlideViewer
                    slides={module.slides}
                    onComplete={handleModuleComplete}
                    language={module.language}
                  />
                ) : (
                  <div className="glass rounded-3xl p-10 text-center">
                    <p className="text-slate-400">
                      No slides available for this module.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>

        {/* Chat widget */}
        {module && <ChatWidget module={module} />}

        {/* Evaluation modal */}
        {module && showEval && (
          <EvaluationModal
            module={module}
            onClose={() => setShowEval(false)}
            onNextModule={handleNextModule}
          />
        )}
      </main>
    </div>
  );
}
