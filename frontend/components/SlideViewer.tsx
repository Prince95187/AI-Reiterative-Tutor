"use client";

import { useState } from "react";
import { type Slide } from "@/lib/api";
import { cn } from "@/lib/utils";
import ProgressBar from "./ProgressBar";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  CheckCircle2,
} from "lucide-react";

interface SlideViewerProps {
  slides: Slide[];
  onComplete?: () => void;
  language?: string;
}

export default function SlideViewer({
  slides,
  onComplete,
  language = "en",
}: SlideViewerProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [speaking, setSpeaking] = useState(false);
  const [animating, setAnimating] = useState(false);

  const slide = slides[current];
  const isLast = current === slides.length - 1;

  function navigate(dir: "next" | "prev") {
    if (animating) return;
    if (dir === "next" && current >= slides.length - 1) return;
    if (dir === "prev" && current <= 0) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (dir === "next" ? c + 1 : c - 1));
      setAnimating(false);
    }, 300);
  }

  function speakSlide() {
    if (typeof window === "undefined") return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = `${slide.title}. ${slide.content}. Key points: ${slide.key_points?.join(". ")}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language + "-IN";
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  if (!slide) return null;

  return (
    <div className="flex flex-col h-full">
      {/* Progress */}
      <div className="mb-6 flex items-center gap-4">
        <ProgressBar
          value={current + 1}
          max={slides.length}
          showPercent={false}
          className="flex-1"
        />
        <span className="text-sm text-slate-400 whitespace-nowrap">
          {current + 1} / {slides.length}
        </span>
      </div>

      {/* Slide dots */}
      <div className="flex items-center gap-1.5 mb-6 justify-center">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? "next" : "prev");
              setCurrent(i);
            }}
            className={cn(
              "rounded-full transition-all duration-300",
              i === current
                ? "w-6 h-2 bg-indigo-500"
                : i < current
                ? "w-2 h-2 bg-indigo-500/50"
                : "w-2 h-2 bg-white/20"
            )}
          />
        ))}
      </div>

      {/* Slide card */}
      <div
        className={cn(
          "flex-1 glass rounded-3xl p-8 md:p-10 transition-all duration-300",
          animating
            ? direction === "next"
              ? "opacity-0 translate-x-8"
              : "opacity-0 -translate-x-8"
            : "opacity-100 translate-x-0"
        )}
      >
        <div className="flex items-start justify-between mb-6">
          <h2 className="font-poppins font-bold text-2xl md:text-3xl text-white leading-tight max-w-2xl">
            {slide.title}
          </h2>
          <button
            onClick={speakSlide}
            className={cn(
              "flex-shrink-0 ml-4 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200",
              speaking
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40"
                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            )}
          >
            {speaking ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>
        </div>

        <p className="text-slate-300 text-lg leading-relaxed mb-8">
          {slide.content}
        </p>

        {slide.key_points && slide.key_points.length > 0 && (
          <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-indigo-400 mb-3 uppercase tracking-wider">
              Key Points
            </h3>
            <ul className="space-y-2">
              {slide.key_points.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => navigate("prev")}
          disabled={current === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm font-medium transition-all duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        {isLast ? (
          <button
            onClick={onComplete}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-green-500/25"
          >
            <CheckCircle2 className="w-4 h-4" />
            Complete Module
          </button>
        ) : (
          <button
            onClick={() => navigate("next")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-500/25"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
