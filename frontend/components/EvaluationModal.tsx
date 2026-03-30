"use client";

import { useState } from "react";
import { type Module, type EvalQuestion, evaluationApi, modulesApi } from "@/lib/api";
import { progressApi } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { CheckCircle2, XCircle, RefreshCcw, ChevronRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface EvaluationModalProps {
  module: Module;
  onClose: () => void;
  onNextModule: () => void;
}

export default function EvaluationModal({
  module,
  onClose,
  onNextModule,
}: EvaluationModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<
    Array<{
      correct: boolean;
      score: number;
      explanation: string;
      next_action: string;
    }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [reteaching, setReteaching] = useState(false);
  const [reteachContent, setReteachContent] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const questions: EvalQuestion[] = module.evaluation_questions || [];
  const q = questions[step];

  async function submitAnswer() {
    if (!answers[step] && !q.options) return;
    setLoading(true);
    try {
      const res = await evaluationApi.answer({
        question: q.question,
        user_answer: answers[step] || "",
        module_id: module.id,
      });
      const newResults = [...results, res];
      setResults(newResults);

      if (!res.correct && res.next_action === "reteach") {
        setReteaching(true);
        const reteach = await evaluationApi.reteach({
          module_id: module.id,
          weak_concept: q.question,
        });
        setReteachContent(
          typeof reteach.content === "string"
            ? reteach.content
            : JSON.stringify(reteach.content)
        );
      } else if (step < questions.length - 1) {
        setStep((s) => s + 1);
      } else {
        setSubmitted(true);
        const totalScore = Math.round(
          newResults.reduce((acc, r) => acc + r.score, 0) / newResults.length
        );
        const user = getUser();
        if (user) {
          await progressApi.update({
            module_id: module.id,
            status: "completed",
            score: totalScore,
          });
        }
      }
    } catch {
      // silent error
    } finally {
      setLoading(false);
    }
  }

  function continueAfterReteach() {
    setReteaching(false);
    setReteachContent("");
    if (step < questions.length - 1) {
      setStep((s) => s + 1);
    } else {
      setSubmitted(true);
    }
  }

  const totalScore = results.length
    ? Math.round(results.reduce((a, r) => a + r.score, 0) / results.length)
    : 0;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-strong rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade_up">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <h2 className="font-poppins font-bold text-xl text-white">
            Module Evaluation
          </h2>
          <p className="text-slate-400 text-sm mt-1">{module.title}</p>
        </div>

        <div className="p-6">
          {submitted ? (
            /* Final results */
            <div className="text-center py-4">
              <div className="text-7xl font-poppins font-extrabold gradient-text mb-2">
                {totalScore}%
              </div>
              <p className="text-slate-400 mb-6">Your score</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {results.filter((r) => r.correct).length}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Correct</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-red-400">
                    {results.filter((r) => !r.correct).length}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Incorrect</div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors"
                >
                  Back to Module
                </button>
                <button
                  onClick={onNextModule}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold transition-all"
                >
                  Next Module
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : reteaching ? (
            /* Reteach view */
            <div>
              <div className="flex items-center gap-2 mb-4 text-orange-400">
                <RefreshCcw className="w-5 h-5" />
                <span className="font-semibold">Let me re-explain this</span>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 mb-6">
                <p className="text-slate-300 text-sm leading-relaxed">
                  {reteachContent}
                </p>
              </div>
              <button
                onClick={continueAfterReteach}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm"
              >
                Got it, Continue
              </button>
            </div>
          ) : q ? (
            /* Question view */
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-slate-500">
                  Question {step + 1} of {questions.length}
                </span>
              </div>

              {/* Previous result */}
              {results[step - 1] !== undefined && (
                <div
                  className={cn(
                    "flex items-start gap-2 rounded-xl p-3 mb-4 text-sm",
                    results[step - 1].correct
                      ? "bg-green-500/10 border border-green-500/20 text-green-400"
                      : "bg-red-500/10 border border-red-500/20 text-red-400"
                  )}
                >
                  {results[step - 1].correct ? (
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{results[step - 1].explanation}</span>
                </div>
              )}

              <h3 className="text-white font-semibold text-lg mb-4 leading-relaxed">
                {q.question}
              </h3>

              {q.options ? (
                <div className="space-y-2 mb-6">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() =>
                        setAnswers((a) => ({ ...a, [step]: opt }))
                      }
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-200 border",
                        answers[step] === opt
                          ? "bg-indigo-500/20 border-indigo-500 text-white"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <textarea
                  value={answers[step] || ""}
                  onChange={(e) =>
                    setAnswers((a) => ({ ...a, [step]: e.target.value }))
                  }
                  rows={3}
                  placeholder="Type your answer..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 resize-none mb-6"
                />
              )}

              <button
                onClick={submitAnswer}
                disabled={loading || (!answers[step] && !q.options)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 disabled:opacity-40 text-white font-semibold text-sm transition-all"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Submit Answer"
                )}
              </button>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">
              No evaluation questions available.
              <br />
              <button
                onClick={onNextModule}
                className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold"
              >
                Next Module
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
