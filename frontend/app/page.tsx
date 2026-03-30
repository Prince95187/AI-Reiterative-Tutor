"use client";

import Link from "next/link";
import { INDIAN_LANGUAGES } from "@/lib/languages";
import {
  Brain,
  Globe2,
  Mic,
  Zap,
  BarChart3,
  RefreshCcw,
  ArrowRight,
  Star,
  ChevronRight,
  BookOpen,
  Layers,
  MessageSquare,
} from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "AI-Powered Lessons",
    desc: "GPT-4 generates modular lessons tailored to your learning style and pace.",
    color: "from-indigo-500 to-violet-600",
  },
  {
    icon: Globe2,
    title: "22 Indian Languages",
    desc: "Learn in Hindi, Tamil, Telugu, Kannada, Bengali and 17 more native languages.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Mic,
    title: "Voice Interaction",
    desc: "Ask questions and get answers using your voice. Full Whisper AI integration.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Zap,
    title: "Adaptive Learning",
    desc: "AI evaluates your answers and re-teaches weak concepts until mastery.",
    color: "from-yellow-500 to-orange-600",
  },
  {
    icon: BarChart3,
    title: "Progress Dashboard",
    desc: "Track XP, completed modules, weak areas and overall score in real-time.",
    color: "from-green-500 to-teal-600",
  },
  {
    icon: RefreshCcw,
    title: "Reiterative Teaching",
    desc: "Never stuck — the AI loops back and explains differently until you get it.",
    color: "from-pink-500 to-rose-600",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Topic",
    desc: "Enter any topic you want to learn and select your preferred language and learning style.",
    icon: BookOpen,
  },
  {
    step: "02",
    title: "AI Builds Your Course",
    desc: "GPT-4 instantly creates modular lessons with slides, explanations and quizzes.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Learn & Get Evaluated",
    desc: "Go through slides, chat or use voice. AI evaluates and re-teaches until you master it.",
    icon: MessageSquare,
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Engineering Student",
    avatar: "PS",
    text: "I finally understood Data Structures in Hindi! The AI re-explained recursion 3 times until it clicked.",
    stars: 5,
  },
  {
    name: "Rajan Menon",
    role: "Self-Learner",
    avatar: "RM",
    text: "Learning machine learning in Malayalam was a dream. This app made it real.",
    stars: 5,
  },
  {
    name: "Ananya Bose",
    role: "School Teacher",
    avatar: "AB",
    text: "I use this to create custom Bengali lessons for my students. Incredible tool!",
    stars: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-hidden">
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="orb orb-indigo w-[600px] h-[600px] -top-40 -left-40" />
        <div className="orb orb-violet w-[500px] h-[500px] top-1/2 -right-60" />
        <div className="orb orb-cyan w-[400px] h-[400px] bottom-0 left-1/2" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-poppins font-bold text-xl gradient-text">
            ART
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#how" className="hover:text-white transition-colors">
            How it works
          </a>
          <a href="#languages" className="hover:text-white transition-colors">
            Languages
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/auth/login"
            className="text-sm text-slate-300 hover:text-white transition-colors px-4 py-2"
          >
            Login
          </Link>
          <Link
            href="/auth/signup"
            className="text-sm bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-5 py-2 rounded-xl font-medium transition-all duration-200 shadow-lg shadow-indigo-500/25"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-slate-300">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span>Powered by GPT-4 + Whisper AI</span>
        </div>

        <h1 className="font-poppins text-6xl md:text-8xl font-extrabold leading-tight mb-6">
          <span className="gradient-text">Learn Anything</span>
          <br />
          <span className="text-white">in Your Language</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
          AI generates personalized lesson modules with slides, voice narration,
          and adaptive evaluation — in all{" "}
          <span className="text-indigo-400 font-semibold">
            22 Indian languages
          </span>
          .
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/auth/signup"
            className="group flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105"
          >
            Start Learning Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/auth/login"
            className="flex items-center gap-2 glass hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200"
          >
            Watch Demo
          </Link>
        </div>

        {/* Floating feature cards */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              label: "Languages",
              value: "22",
              sub: "Indian Languages",
              color: "from-indigo-500 to-violet-600",
            },
            {
              label: "AI Model",
              value: "GPT-4",
              sub: "Latest AI Engine",
              color: "from-cyan-500 to-blue-600",
            },
            {
              label: "Teaching",
              value: "100%",
              sub: "Adaptive Learning",
              color: "from-violet-500 to-purple-600",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 hover:scale-105 animate-float"
              style={{ animationDelay: `${Math.random() * 2}s` }}
            >
              <div
                className={`text-4xl font-poppins font-extrabold bg-gradient-to-r ${card.color} bg-clip-text text-transparent mb-1`}
              >
                {card.value}
              </div>
              <div className="text-slate-400 text-sm">{card.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Master Any Topic</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A complete AI-powered learning ecosystem built for Indian learners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 group hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-poppins font-bold text-white text-lg mb-2">
                {f.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-indigo-500 to-violet-500 opacity-50" />
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} className="relative text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-6 shadow-xl shadow-indigo-500/30">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-6xl font-poppins font-extrabold text-white/5 absolute -top-2 left-1/2 -translate-x-1/2">
                {step.step}
              </div>
              <h3 className="font-poppins font-bold text-xl text-white mb-3">
                {step.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Languages showcase */}
      <section id="languages" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-4">
            Learn in <span className="gradient-text">22 Indian Languages</span>
          </h2>
          <p className="text-slate-400 text-lg">
            From Kashmir to Kanyakumari, we speak your language.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {INDIAN_LANGUAGES.map((lang) => (
            <div
              key={lang.iso}
              className="glass rounded-xl p-3 text-center hover:bg-white/5 transition-all duration-200 hover:scale-105 group cursor-default"
            >
              <div className="text-xl mb-1">{lang.native}</div>
              <div className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                {lang.name}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-poppins text-4xl font-bold text-white mb-4">
            Loved by <span className="gradient-text">Learners</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-6 hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">
                    {t.name}
                  </div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="glass-strong rounded-3xl p-12">
          <h2 className="font-poppins text-4xl md:text-5xl font-extrabold text-white mb-4">
            Ready to Start <span className="gradient-text">Learning?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Join thousands of learners mastering topics in their own language.
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 shadow-2xl shadow-indigo-500/30 hover:scale-105"
          >
            Get Started Free <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-slate-500 text-sm">
        <p>
          © 2024 AI Reiterative Tutor. Built with ❤️ for Indian learners.
        </p>
      </footer>
    </div>
  );
}
