"use client";

import { type Module } from "@/lib/api";
import { cn } from "@/lib/utils";
import ProgressBar from "./ProgressBar";
import {
  BookOpen,
  Clock,
  ChevronRight,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";

interface ModuleCardProps {
  module: Module;
  status?: "not_started" | "in_progress" | "completed";
  score?: number;
  className?: string;
}

export default function ModuleCard({
  module,
  status = "not_started",
  score,
  className,
}: ModuleCardProps) {
  const statusConfig = {
    not_started: {
      label: "Not Started",
      color: "text-slate-400",
      icon: PlayCircle,
      bg: "bg-slate-500/20",
    },
    in_progress: {
      label: "In Progress",
      color: "text-blue-400",
      icon: Clock,
      bg: "bg-blue-500/20",
    },
    completed: {
      label: "Completed",
      color: "text-green-400",
      icon: CheckCircle2,
      bg: "bg-green-500/20",
    },
  };

  const cfg = statusConfig[status];

  return (
    <Link href={`/learn/${module.id}`}>
      <div
        className={cn(
          "glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/10 group cursor-pointer",
          className
        )}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-poppins font-semibold text-white text-sm leading-tight line-clamp-1">
                {module.title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {module.slides?.length ?? 0} slides
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
        </div>

        <p className="text-sm text-slate-400 line-clamp-2 mb-4">
          {module.description}
        </p>

        <div className="flex items-center justify-between">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg",
              cfg.bg,
              cfg.color
            )}
          >
            <cfg.icon className="w-3 h-3" />
            {cfg.label}
          </span>
          {score !== undefined && (
            <span className="text-xs text-slate-500">
              Score:{" "}
              <span className="text-white font-semibold">{score}%</span>
            </span>
          )}
        </div>

        {status === "in_progress" && score !== undefined && (
          <ProgressBar value={score} className="mt-3" size="sm" showPercent={false} />
        )}
      </div>
    </Link>
  );
}
