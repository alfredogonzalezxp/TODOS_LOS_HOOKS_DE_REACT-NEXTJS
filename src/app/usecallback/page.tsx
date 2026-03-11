"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { MousePointer2, Zap, Activity, ShieldCheck, RefreshCcw, Info, Hash, Type, User } from "lucide-react";

// --- Memoized Child Components ---

// High-performance Input that only re-renders if its specific props change
const MemoizedInput = React.memo(({ label, value, onChange, icon: Icon, id }: { 
  label: string, 
  value: string, 
  onChange: (val: string) => void,
  icon: any,
  id: string
}) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 transition-all hover:border-indigo-500/20 group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-zinc-400">
           <Icon size={14} className="group-hover:text-indigo-400 transition-colors" />
           <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-mono text-zinc-600">RENDERS:</span>
           <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/5 ${renderCount.current > 1 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {renderCount.current}
           </span>
        </div>
      </div>
      
      <input 
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Enter ${label.toLowerCase()}...`}
        className="w-full bg-zinc-950/50 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-indigo-500/30 transition-all text-sm placeholder:text-zinc-700"
      />
    </div>
  );
});

MemoizedInput.displayName = "MemoizedInput";

// --- Main Page ---

export default function UseCallbackPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [isOptimized, setIsOptimized] = useState(true);
  const [renderTrigger, setRenderTrigger] = useState(0);

  // 1. Optimized Handlers (Stable References)
  const handleNameChange = useCallback((val: string) => setName(val), []);
  const handleEmailChange = useCallback((val: string) => setEmail(val), []);
  const handleOrgChange = useCallback((val: string) => setOrg(val), []);

  // 2. Unoptimized Handlers (Re-created on every render)
  const handleNameChangeRaw = (val: string) => setName(val);
  const handleEmailChangeRaw = (val: string) => setEmail(val);
  const handleOrgChangeRaw = (val: string) => setOrg(val);

  return (
    <div className="min-h-screen bg-[#08080a] text-zinc-100 selection:bg-indigo-500/30 font-sans pb-20 transition-colors duration-700">
      <main className="relative max-w-5xl mx-auto pt-28 px-6">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce" />
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs">Reference Stability</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            Form Optimizer <span className="text-indigo-500/80 italic">useCallback</span>
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed max-w-xl">
             Memoize function definitions to prevent downstream components from re-rendering when their parents update.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form Area */}
          <section className="lg:col-span-8 space-y-6">
            <div className="bg-zinc-900/30 border border-white/5 rounded-[32px] p-8 backdrop-blur-3xl overflow-hidden relative">
               <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                     <div className="h-10 w-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/20 shadow-lg shadow-indigo-500/5">
                        <ShieldCheck size={20} />
                     </div>
                     <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest leading-none mb-1">Mega-Form Instance</h2>
                        <p className="text-[10px] text-zinc-500 font-mono tracking-tighter">REF_MODE: {isOptimized ? "STABLE" : "DYNAMIC"}</p>
                     </div>
                  </div>

                  <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/5">
                    <button 
                      onClick={() => setIsOptimized(true)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all ${isOptimized ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-zinc-600 hover:text-zinc-400"}`}
                    >
                      OPTIMIZED
                    </button>
                    <button 
                      onClick={() => setIsOptimized(false)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all ${!isOptimized ? "bg-rose-500/20 text-rose-500 border border-rose-500/20" : "text-zinc-600 hover:text-zinc-400"}`}
                    >
                      RAW_MODE
                    </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <MemoizedInput 
                    label="Identity Name" 
                    value={name} 
                    onChange={isOptimized ? handleNameChange : handleNameChangeRaw}
                    icon={User}
                    id="name"
                  />
                  <MemoizedInput 
                    label="Mail Protocol" 
                    value={email} 
                    onChange={isOptimized ? handleEmailChange : handleEmailChangeRaw}
                    icon={Type}
                    id="email"
                  />
                  <MemoizedInput 
                    label="Organization" 
                    value={org} 
                    onChange={isOptimized ? handleOrgChange : handleOrgChangeRaw}
                    icon={Hash}
                    id="org"
                    className="md:col-span-2"
                  />
               </div>
               
               <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-6 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                     <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Live Status
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                        Callback Locked
                     </div>
                  </div>
                  <div className="text-[10px] text-zinc-600 italic">
                     Check console logs for re-render traces
                  </div>
               </div>
            </div>

            <div className="p-8 bg-black border border-white/5 rounded-[32px] flex items-center justify-between group overflow-hidden relative">
               <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="relative">
                  <h3 className="text-xl font-bold mb-1">State Reset</h3>
                  <p className="text-xs text-zinc-500">Flush all local data and reset render counters.</p>
               </div>
               <button 
                 onClick={() => {
                   setName(""); setEmail(""); setOrg("");
                 }}
                 className="relative h-12 w-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white text-zinc-400 hover:text-black transition-all"
               >
                  <RefreshCcw size={20} />
               </button>
            </div>
          </section>

          {/* Side Explanation Panel */}
          <section className="lg:col-span-4 space-y-6">
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
              <label className="block text-[10px] font-black text-indigo-500 uppercase mb-4 tracking-widest flex items-center gap-2">
                <Activity size={12} /> The Re-render Loop
              </label>
              
              <div className="space-y-4">
                 <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                    <p className="text-[11px] text-zinc-400 leading-relaxed mb-4">
                       When you type in one field, the entire <code className="text-indigo-400">UseCallbackPage</code> re-renders.
                    </p>
                    <div className="flex items-center justify-between p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10">
                       <span className="text-[10px] font-bold text-indigo-400 uppercase">Trigger Count:</span>
                       <span className="text-sm font-black text-white">{renderTrigger}</span>
                    </div>
                 </div>

                 <button 
                   onClick={() => setRenderTrigger(t => t + 1)}
                   className="w-full py-4 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-2xl text-[10px] font-bold text-indigo-400 uppercase tracking-widest transition-all"
                 >
                   Manual Re-render
                 </button>
              </div>

              <p className="mt-6 text-[11px] text-zinc-500 leading-relaxed">
                {isOptimized 
                  ? "✅ WITH useCallback: The children don't re-render because the function memory address stays the same."
                  : "🚀 WITHOUT useCallback: Every child re-renders because a NEW function is created every time."}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-indigo-500/5 border border-indigo-500/10 flex flex-col gap-4">
               <div className="flex items-center gap-2 text-indigo-400">
                  <Info size={16} />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Crucial Note</h3>
               </div>
               <p className="text-[11px] text-zinc-500 leading-relaxed uppercase tracking-tighter">
                  `useCallback` is nearly useless without `React.memo`. It only provides value when passed to a component that skips renders based on prop equality.
               </p>
            </div>
            
            <div className="flex items-center justify-center pb-8 opacity-20 group">
               <MousePointer2 size={40} className="text-zinc-700 group-hover:text-indigo-500 group-hover:animate-pulse transition-colors" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
