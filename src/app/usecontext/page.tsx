"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { Settings, User, Palette, Monitor, Check, Sparkles, Globe, Shield } from "lucide-react";

export default function UseContextPage() {
  const { theme, accent, userName, setTheme, setAccent, setUserName } = useApp();

  const themes: { id: "dark" | "midnight" | "emerald"; name: string; color: string }[] = [
    { id: "dark", name: "Deep Gray", color: "bg-zinc-800" },
    { id: "midnight", name: "Midnight Blue", color: "bg-blue-950" },
    { id: "emerald", name: "Gothic Forest", color: "bg-emerald-950" },
  ];

  const accents: { id: "indigo" | "emerald" | "rose" | "amber"; color: string }[] = [
    { id: "indigo", color: "bg-indigo-500" },
    { id: "emerald", color: "bg-emerald-500" },
    { id: "rose", color: "bg-rose-500" },
    { id: "amber", color: "bg-amber-500" },
  ];

  const accentColors = {
    indigo: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10 shadow-indigo-500/20",
    emerald: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10 shadow-emerald-500/20",
    rose: "text-rose-400 border-rose-500/30 bg-rose-500/10 shadow-rose-500/20",
    amber: "text-amber-400 border-amber-500/30 bg-amber-500/10 shadow-amber-500/20",
  };

  const bgPresets = {
    dark: "bg-[#0f1115]",
    midnight: "bg-[#050a14]",
    emerald: "bg-[#06100c]",
  };

  return (
    <div className={`min-h-screen ${bgPresets[theme]} text-zinc-100 selection:bg-indigo-500/30 font-sans pb-20 transition-colors duration-700`}>
      <main className="relative max-w-4xl mx-auto pt-28 px-6">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className={`h-8 w-1 rounded-full ${accents.find(a => a.id === accent)?.color}`} />
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs">Global State Sync</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            useContext Control Center
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed max-w-xl">
             Eliminate "Prop Drilling" by sharing data across your entire app instance through a centralized context provider.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Settings Canvas */}
          <section className="lg:col-span-7 bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-2xl">
            <div className="flex items-center gap-2 mb-8 text-zinc-400">
              <Settings size={18} />
              <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Global Config</h2>
            </div>

            <div className="space-y-10">
              {/* User Identity */}
              <div>
                <label className="block text-xs font-bold text-zinc-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
                  <User size={12} /> Identity Signature
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-white/20 transition-all text-zinc-200 placeholder:text-zinc-700"
                  placeholder="Enter your name..."
                />
              </div>

              {/* Theme Selector */}
              <div>
                <label className="block text-xs font-bold text-zinc-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
                  <Monitor size={12} /> Visual Environment
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                        theme === t.id ? "bg-white/5 border-white/20" : "border-transparent text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      <div className={`h-8 w-8 rounded-lg shadow-inner ${t.color}`} />
                      <span className="text-[10px] font-bold">{t.name}</span>
                      {theme === t.id && <div className="absolute top-2 right-2 h-1.5 w-1.5 bg-emerald-400 rounded-full" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accent Selector */}
              <div>
                <label className="block text-xs font-bold text-zinc-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
                  <Palette size={12} /> Energy Signature
                </label>
                <div className="flex gap-4">
                  {accents.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setAccent(a.id)}
                      className={`h-12 w-12 rounded-full border-4 flex items-center justify-center transition-all ${
                        accent === a.id ? "border-white/20 scale-110 shadow-lg" : "border-transparent opacity-40 hover:opacity-100"
                      } ${a.color}`}
                    >
                      {accent === a.id && <Check size={20} className="text-white" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Real-time Preview */}
          <section className="lg:col-span-5 space-y-6">
            <div className={`p-8 rounded-3xl border shadow-2xl transition-all duration-500 ${accentColors[accent]}`}>
              <div className="flex items-center justify-between mb-8">
                <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                  <Sparkles size={20} />
                </div>
                <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase">Live View</div>
              </div>
              
              <h3 className="text-2xl font-black mb-1">Hello, {userName}</h3>
              <p className="text-zinc-400 text-sm font-medium opacity-80 mb-6">Your profile is synchronized globally.</p>
              
              <div className="grid grid-cols-2 gap-3 mt-auto pt-6 border-t border-white/10">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                   <Globe size={14} className="mb-2 opacity-50" />
                   <div className="text-[10px] text-zinc-500 font-bold uppercase">Locale</div>
                   <div className="text-xs font-bold text-zinc-200 uppercase tracking-widest">Global</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                   <Shield size={14} className="mb-2 opacity-50" />
                   <div className="text-[10px] text-zinc-500 font-bold uppercase">Auth</div>
                   <div className="text-xs font-bold text-zinc-200 uppercase tracking-widest text-[#00ff9d]">Verified</div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 font-mono text-[11px] leading-relaxed text-zinc-500">
               <div className="flex items-center gap-2 mb-3 text-zinc-600">
                  <div className="h-2 w-2 bg-zinc-700 rounded-full" />
                  <span>DEBUG_CONSOLE</span>
               </div>
               <p>{" > "} context.theme = <span className={`text-${accent}-400`}>"{theme}"</span></p>
               <p>{" > "} context.accent = <span className={`text-${accent}-400`}>"{accent}"</span></p>
               <p>{" > "} context.user = <span className={`text-${accent}-400`}>"{userName}"</span></p>
               <p className="animate-pulse">{" > "} sync_status = "active"</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
