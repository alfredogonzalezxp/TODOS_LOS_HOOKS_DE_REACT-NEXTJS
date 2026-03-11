"use client";

import { useState, useEffect } from "react";
import { Activity, ShieldAlert, Wifi, Terminal, RefreshCw, Layers } from "lucide-react";

export default function UseEffectPage() {
  const [metrics, setMetrics] = useState({
    cpu: 12,
    memory: 45,
    latency: 24,
  });
  const [logs, setLogs] = useState<string[]>([]);
  const [windowWidth, setWindowWidth] = useState(0);

  // Example 1: onMount (Empty dependency array)
  useEffect(() => {
    addLog("System initialized: Monitoring started.");

    // Set initial window width
    setWindowWidth(window.innerWidth);

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      addLog(`Window resized: ${window.innerWidth}px`);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup function: onUnmount
    return () => {
      window.removeEventListener("resize", handleResize);
      addLog("System shutdown: Cleanup successful.");
    };
  }, []);

  // Example 2: Periodic Effect (Interval)
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.floor(Math.random() * 20) + 5,
        memory: Math.floor(Math.random() * 10) + 40,
        latency: Math.floor(Math.random() * 50) + 5,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Example 3: On Dependency Change
  useEffect(() => {
    if (metrics.cpu > 20) {
      addLog(`Alert: High CPU usage detected (${metrics.cpu}%)`);
    }
  }, [metrics.cpu]);

  const addLog = (message: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [`[${time}] ${message}`, ...prev].slice(0, 5));
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-emerald-400 selection:bg-emerald-500/30 font-mono pb-20">
      <main className="relative max-w-4xl mx-auto pt-28 px-6">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-emerald-500/60 font-medium tracking-widest uppercase text-xs">Deep Space Monitor</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tighter text-zinc-100 italic">
            useEffect() <span className="text-emerald-500">Lifecycle</span>
          </h1>
          <p className="mt-4 text-zinc-500 leading-relaxed max-w-lg font-sans">
            Managing side effects, global events, and real-time synchronization with external systems.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Metric Cards */}
          <div className="bg-zinc-900/30 border border-emerald-500/10 rounded-xl p-4 flex flex-col items-center justify-center gap-2">
            <Activity size={20} className="text-emerald-500" />
            <span className="text-[10px] text-zinc-600 uppercase font-black uppercase tracking-tighter">CPU Load</span>
            <span className="text-2xl font-black text-zinc-100">{metrics.cpu}%</span>
            <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-emerald-500 transition-all duration-1000"
                style={{ width: `${metrics.cpu}%` }}
              />
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-emerald-500/10 rounded-xl p-4 flex flex-col items-center justify-center gap-2">
            <Layers size={20} className="text-emerald-600" />
            <span className="text-[10px] text-zinc-600 uppercase font-black uppercase tracking-tighter">Memory Used</span>
            <span className="text-2xl font-black text-zinc-100">{metrics.memory}GB</span>
            <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-emerald-600 transition-all duration-1000"
                style={{ width: `${metrics.memory}%` }}
              />
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-emerald-500/10 rounded-xl p-4 flex flex-col items-center justify-center gap-2">
            <Wifi size={20} className="text-emerald-400" />
            <span className="text-[10px] text-zinc-600 uppercase font-black uppercase tracking-tighter">Network Latency</span>
            <span className="text-2xl font-black text-zinc-100">{metrics.latency}ms</span>
            <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-emerald-400 transition-all duration-1000"
                style={{ width: `${(metrics.latency / 100) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Terminal Log */}
          <section className="bg-zinc-950 border border-emerald-500/20 rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-zinc-900/50 px-4 py-2 border-b border-emerald-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-emerald-500" />
                <span className="text-xs font-bold text-zinc-400">SESSION_LOG.EXE</span>
              </div>
              <RefreshCw size={12} className="text-zinc-600 animate-spin-slow" />
            </div>
            <div className="p-6 space-y-2 min-h-[300px]">
              {logs.map((log, i) => (
                <p key={i} className={`text-xs ${i === 0 ? "text-emerald-400" : "text-emerald-900"}`}>
                  {log}
                </p>
              ))}
              <div className="flex gap-2 text-xs text-emerald-400">
                <span className="animate-pulse text-emerald-500">{">"}</span>
                <span className="bg-emerald-500 w-1.5 h-4 inline-block animate-pulse" />
              </div>
            </div>
          </section>

          {/* Explanation Overlay */}
          <section className="space-y-6 flex flex-col justify-center">
            <div className="flex items-start gap-4">
              <div className="mt-1 h-2 w-2 bg-emerald-500 rounded-full shrink-0" />
              <div>
                <h3 className="text-zinc-200 font-bold mb-1">Mount Synchronization</h3>
                <p className="text-zinc-500 text-sm font-sans leading-relaxed">
                  The system initialized at <span className="text-emerald-300">{windowWidth}px</span>. This logic only runs once when the component enters the DOM.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 h-2 w-2 bg-emerald-500 rounded-full shrink-0" />
              <div>
                <h3 className="text-zinc-200 font-bold mb-1">Live Subscriptions</h3>
                <p className="text-zinc-500 text-sm font-sans leading-relaxed">
                  Notice the logs update when you resize your browser. `useEffect` ensures these global listeners are cleaned up when leaving.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
              <ShieldAlert size={20} className="text-emerald-500 shrink-0" />
              <p className="text-xs text-emerald-500 font-medium">
                ALERT_PROTOCOL: Dependency array [metrics.cpu] monitors for usage spikes {" > "} 20%.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
