"use client";

import Link from "next/link";
import { Layers, Activity, Zap, ArrowRight, Code, Sparkles, Wallet, MonitorPlay, Brain, MousePointer2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1115] text-zinc-100 selection:bg-indigo-500/30 font-sans">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <main className="relative max-w-5xl mx-auto pt-32 px-6 pb-20">
        <header className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <Zap size={14} className="text-indigo-400" />
            <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">Interactive Learning</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 mb-6">
            React Hooks Showcase
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore the power of modern React hooks through professional implementations, real-world patterns, and premium design systems.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* useState Card */}
          <Link href="/usestate" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col justify-between group-hover:border-indigo-500/50 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform">
                  <Layers size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3">useState</h2>
                <p className="text-zinc-500 line-clamp-2 text-sm">Master local state management with a professional task dashboard and real-time filtering.</p>
              </div>
              <div className="mt-8 flex items-center text-indigo-400 font-bold text-sm gap-2">
                Explore Implementation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* useEffect Card */}
          <Link href="/useeffect" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent opacity-50 transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col justify-between group-hover:border-purple-500/50 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                  <Activity size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3">useEffect</h2>
                <p className="text-zinc-500 line-clamp-2 text-sm">Synchronize with external systems. Experience lifecycle management through a live monitor.</p>
              </div>
              <div className="mt-8 flex items-center text-purple-400 font-bold text-sm gap-2">
                Launch Dashboard
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* useContext Card */}
          <Link href="/usecontext" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent opacity-50 transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col justify-between group-hover:border-emerald-500/50 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                  <Sparkles size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3">useContext</h2>
                <p className="text-zinc-500 line-clamp-2 text-sm">Synchronize global state. Manage themes and user settings effortlessly across the app.</p>
              </div>
              <div className="mt-8 flex items-center text-emerald-400 font-bold text-sm gap-2">
                Open Control Center
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* useReducer Card */}
          <Link href="/usereducer" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col justify-between group-hover:border-amber-500/50 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6 text-amber-400 group-hover:scale-110 transition-transform">
                  <Wallet size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3">useReducer</h2>
                <p className="text-zinc-500 line-clamp-2 text-sm">Centralize complex state logic. Manage a financial ledger through a deterministic system.</p>
              </div>
              <div className="mt-8 flex items-center text-amber-400 font-bold text-sm gap-2">
                Open Ledger
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* useMemo Card */}
          <Link href="/usememo" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col justify-between group-hover:border-blue-500/50 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                  <Brain size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3">useMemo</h2>
                <p className="text-zinc-500 line-clamp-2 text-sm">Optimize performance. Cache expensive calculations to keep your UI feeling butter smooth.</p>
              </div>
              <div className="mt-8 flex items-center text-blue-400 font-bold text-sm gap-2">
                Open Analytics Lab
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* useCallback Card */}
          <Link href="/usecallback" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col justify-between group-hover:border-indigo-500/50 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform">
                  <MousePointer2 size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-3">useCallback</h2>
                <p className="text-zinc-500 line-clamp-2 text-sm">Lock function references. Prevent wasteful child re-renders and maintain stable memory addresses.</p>
              </div>
              <div className="mt-8 flex items-center text-indigo-400 font-bold text-sm gap-2">
                Open Form Optimizer
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* useRef Card */}
          <Link href="/useref" className="group relative block p-px rounded-2xl overflow-hidden active:scale-[0.98] transition-transform md:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500/20 to-transparent transition-opacity group-hover:opacity-100" />
            <div className="relative h-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between group-hover:border-rose-500/20 transition-colors">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform shadow-2xl">
                  <MonitorPlay size={28} />
                </div>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold mb-1">useRef</h2>
                  <p className="text-zinc-500 text-sm max-w-sm">Bridge the gap to the DOM. Control media elements and manage mutable values directly.</p>
                </div>
              </div>
              <div className="mt-8 md:mt-0 flex items-center text-rose-400 font-bold text-sm gap-2 bg-white/5 px-6 py-3 rounded-xl border border-white/5 group-hover:bg-white/10 transition-colors">
                Open Media Studio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        {/* Documentation Section */}
        <section className="mt-24 pt-12 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-indigo-500/5 rounded-3xl p-8 md:p-12 border border-indigo-500/10">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Deep Dive Documentation</h3>
              <p className="text-zinc-500 max-w-sm">Every implementation includes a detailed breakdown of core React concepts and best practices.</p>
            </div>
            <Link href="/USESTATE_EXPLANATION.md" className="flex items-center gap-3 bg-zinc-100 text-zinc-900 px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors">
              <Code size={18} />
              Read Explanations
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
