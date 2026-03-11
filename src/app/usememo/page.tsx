"use client";

import React, { useMemo, useState } from "react";
import { Brain, Zap, Clock, Search, RefreshCcw, Info, BarChart3, Binary, Flame } from "lucide-react";

export default function UseMemoPage() {
  // State for data source
  const [dataSize, setDataSize] = useState(5000);
  const [search, setSearch] = useState("");
  
  // Local state that shouldn't trigger calculation re-runs
  const [counter, setCounter] = useState(0);
  const [isOptimized, setIsOptimized] = useState(true);

  // 1. Expensive Data Generation
  // This simulates a heavy computation that logic depends on
  const generateData = (size: number) => {
    // console.log("Generating data...");
    return Array.from({ length: size }, (_, i) => ({
      id: i,
      value: Math.random() * 100,
      factor: Math.sin(i) * Math.cos(i),
      timestamp: Date.now() + i
    }));
  };

  const rawData = useMemo(() => generateData(dataSize), [dataSize]);

  // 2. Heavy Calculation (The target for useMemo)
  // We simulate an expensive filter/reduction
  const runExpensiveCalculation = (data: any[], filter: string) => {
    // Artificial Delay to simulate heavy CPU load
    const start = performance.now();
    
    // Perform complex filtering
    const filtered = data.filter(item => 
      item.id.toString().includes(filter) || item.value.toFixed(2).includes(filter)
    );

    // Summation logic
    const sum = filtered.reduce((acc, curr) => acc + curr.value * curr.factor, 0);

    const end = performance.now();
    return { sum, count: filtered.length, time: end - start };
  };

  // Switch between optimized and unoptimized (just for demonstration)
  // In a real app, you'd always want it optimized
  const result = isOptimized 
    ? useMemo(() => runExpensiveCalculation(rawData, search), [rawData, search])
    : runExpensiveCalculation(rawData, search);

  return (
    <div className="min-h-screen bg-[#05070a] text-zinc-100 selection:bg-blue-500/30 font-sans pb-20 transition-colors duration-700">
      <main className="relative max-w-5xl mx-auto pt-28 px-6">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs">Performance Optimization</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            Analytics Lab <span className="text-blue-500/80 italic">useMemo</span>
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed max-w-xl">
            Cache the results of expensive calculations between re-renders to maintain high-frequency UI responsiveness.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Lab Canvas */}
          <section className="lg:col-span-8 space-y-6">
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-3xl overflow-hidden relative">
              <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                       <Binary size={20} />
                    </div>
                    <div>
                       <h2 className="text-sm font-bold uppercase tracking-widest leading-none mb-1">Calculation Engine</h2>
                       <p className="text-[10px] text-zinc-500 font-mono tracking-tighter">DATASET_SIZE: {dataSize.toLocaleString()} UNITS</p>
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-2 bg-zinc-950 p-1 rounded-xl border border-white/5">
                    <button 
                      onClick={() => setIsOptimized(true)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${isOptimized ? "bg-blue-500 text-white" : "text-zinc-600"}`}
                    >
                      OPTIMIZED
                    </button>
                    <button 
                      onClick={() => setIsOptimized(false)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${!isOptimized ? "bg-rose-500 text-white" : "text-zinc-600"}`}
                    >
                      UNOPTIMIZED
                    </button>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                 <div className="bg-zinc-950/50 p-4 rounded-2xl border border-white/5">
                    <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Processed Nodes</div>
                    <div className="text-2xl font-black">{result.count.toLocaleString()}</div>
                 </div>
                 <div className="bg-zinc-950/50 p-4 rounded-2xl border border-white/5">
                    <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Computed Delta</div>
                    <div className="text-2xl font-black text-blue-400">{result.sum.toFixed(2)}</div>
                 </div>
                 <div className="bg-zinc-950/50 p-4 rounded-2xl border border-white/5 relative group">
                    <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Execution Time</div>
                    <div className={`text-2xl font-black ${result.time > 5 ? "text-rose-400" : "text-emerald-400"}`}>
                       {result.time.toFixed(2)}ms
                    </div>
                    {!isOptimized && result.time > 1 && (
                       <Flame size={14} className="absolute top-4 right-4 text-rose-500 animate-pulse" />
                    )}
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                    <input 
                      type="text"
                      placeholder="Filter dataset in real-time..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full bg-zinc-950/50 border border-white/10 rounded-2xl py-4 px-12 outline-none focus:border-blue-500/30 transition-all text-sm"
                    />
                 </div>
              </div>
            </div>

            <div className="bg-zinc-900/20 border border-white/5 rounded-3xl p-8">
               <div className="flex items-center gap-2 mb-6">
                  <BarChart3 size={18} className="text-blue-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Dataset Configuration</h3>
               </div>
               <input 
                 type="range"
                 min="100"
                 max="20000"
                 step="100"
                 value={dataSize}
                 onChange={(e) => setDataSize(parseInt(e.target.value))}
                 className="w-full accent-blue-500 mb-4 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
               />
               <div className="flex justify-between text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                  <span>100 Units</span>
                  <span>{dataSize.toLocaleString()} Entities</span>
                  <span>20,000 Units</span>
               </div>
            </div>
          </section>

          {/* Side Control Panel */}
          <section className="lg:col-span-4 space-y-6">
            {/* The "Troublemaker" State */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
              <label className="block text-[10px] font-black text-blue-500 uppercase mb-4 tracking-widest flex items-center gap-2">
                <RefreshCcw size={12} /> External Trigger
              </label>
              
              <div className="flex items-center justify-between mb-4">
                 <span className="text-xs text-zinc-400 font-medium">Re-render Trigger:</span>
                 <span className="text-2xl font-black text-white">{counter}</span>
              </div>

              <button 
                onClick={() => setCounter(c => c + 1)}
                className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl text-xs font-bold transition-all active:scale-95"
              >
                Increment Counter
              </button>
              
              <p className="mt-4 text-[10px] text-zinc-500 leading-relaxed italic">
                {isOptimized 
                  ? "✅ WITH useMemo: Incrementing this button won't trigger the expensive calculation above." 
                  : "🚀 WITHOUT useMemo: Every button click forces the calculation to re-run, causing UI lag!"}
              </p>
            </div>

            {/* Performance Metric */}
            <div className="bg-blue-500/5 border border-blue-500/10 rounded-3xl p-6">
               <div className="flex items-center gap-2 text-blue-400 mb-4">
                  <Clock size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Cache Status</span>
               </div>
               <div className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full ${isOptimized ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
                  <span className="text-xs font-bold">{isOptimized ? "MEMOIZED_ACTIVE" : "DIRECT_COMPUTE"}</span>
               </div>
            </div>

            {/* Quick Tip */}
            <div className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 flex flex-col gap-4">
               <div className="flex items-center gap-2 text-zinc-200">
                  <Info size={16} className="text-blue-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Optimization Strategy</h3>
               </div>
               <p className="text-[11px] text-zinc-500 leading-relaxed uppercase tracking-tighter">
                  Use `useMemo` when you have a function that takes significant CPU time and depends on specific props or state. It prevents the work from repeating during unrelated updates.
               </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
