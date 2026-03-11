"use client";

import React, { useRef, useState, useEffect } from "react";
import { Play, Pause, RotateCw, Focus, Timer, MonitorPlay, Zap, Info, SkipForward, SkipBack } from "lucide-react";

export default function UseRefPage() {
  // DOM References
  const videoRef = useRef<HTMLVideoElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Mutable Values (No re-renders)
  const renderCount = useRef(0);
  const timerId = useRef<NodeJS.Timeout | null>(null);
  
  // UI State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Auto-focus on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Track renders
  renderCount.current += 1;

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleSkip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const startTimer = () => {
    if (timerId.current) return;
    setIsTimerActive(true);
    timerId.current = setInterval(() => {
      // Logic here happens but doesn't trigger re-render unless we update a state
      // Here we update state to show the time, but the ID itself is stored in a ref
      console.log("Timer ticking...");
    }, 100);
  };

  const stopTimer = () => {
    if (timerId.current) {
      clearInterval(timerId.current);
      timerId.current = null;
      setIsTimerActive(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 selection:bg-rose-500/30 font-sans pb-20 transition-colors duration-700">
      <main className="relative max-w-5xl mx-auto pt-28 px-6">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 bg-rose-500 rounded-full animate-ping" />
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs">Direct API Access</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            Media Studio <span className="text-rose-500/80 italic">useRef</span>
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed max-w-xl">
             Access the DOM directly and store mutable values that persist across renders without triggering a visual update cycle.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Video Control Center */}
          <section className="lg:col-span-8 bg-zinc-900/30 border border-white/5 rounded-3xl p-1 overflow-hidden backdrop-blur-3xl shadow-2xl">
            <div className="relative aspect-video bg-zinc-950 rounded-[22px] overflow-hidden group">
              {/* Replace with a real video or a placeholder that looks professional */}
              <video 
                ref={videoRef}
                onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
                className="w-full h-full object-cover opacity-60"
                src="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-laptop-34440-large.mp4"
                loop
              />
              
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/90 to-transparent flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-rose-500 transition-all duration-150" 
                      style={{ width: `${(currentTime / (videoRef.current?.duration || 1)) * 100}%` }} 
                    />
                 </div>
                 
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <button onClick={() => handleSkip(-10)} className="text-white/60 hover:text-white transition-colors">
                        <SkipBack size={20} />
                      </button>
                      <button 
                        onClick={handlePlayPause}
                        className="h-12 w-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                      >
                        {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
                      </button>
                      <button onClick={() => handleSkip(10)} className="text-white/60 hover:text-white transition-colors">
                        <SkipForward size={20} />
                      </button>
                   </div>
                   <div className="text-xs font-mono text-white/50">
                      STUDIO_PLAYBACK: {currentTime.toFixed(2)}s
                   </div>
                 </div>
              </div>

              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <MonitorPlay size={64} className="text-white/10" />
                </div>
              )}
            </div>
            
            <div className="p-8 flex items-center justify-between text-zinc-500">
               <div className="flex items-center gap-2">
                  <Zap size={14} className="text-rose-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">DOM Bridge Active</span>
               </div>
               <div className="text-[10px] font-mono">
                  REF_ADDR: video_0x3F2A
               </div>
            </div>
          </section>

          {/* Control & Debug Panel */}
          <section className="lg:col-span-4 space-y-6">
            {/* Auto-focus Demo */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
              <label className="block text-[10px] font-black text-rose-500 uppercase mb-4 tracking-widest flex items-center gap-2">
                <Focus size={12} /> Auto-Focus Instance
              </label>
              <input
                ref={inputRef}
                type="text"
                placeholder="Type here immediately..."
                className="w-full bg-zinc-950/50 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-rose-500/30 transition-all text-sm placeholder:text-zinc-700"
              />
              <p className="mt-3 text-[10px] text-zinc-500 italic">
                This field was captured by `inputRef.current.focus()` immediately on mount.
              </p>
            </div>

            {/* Persistent Value Demo */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
              <label className="block text-[10px] font-black text-rose-500 uppercase mb-4 tracking-widest flex items-center gap-2">
                <Timer size={12} /> Persistent Mutables
              </label>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                   <span className="text-xs text-zinc-400">Total Renders:</span>
                   <span className="text-sm font-bold text-white">{renderCount.current}</span>
                </div>
                
                <div className="flex gap-2">
                   <button 
                     onClick={isTimerActive ? stopTimer : startTimer}
                     className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                       isTimerActive ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" : "bg-white/5 text-zinc-400 border border-white/5 hover:bg-white/10"
                     }`}
                   >
                     {isTimerActive ? "Clear Interval" : "Init Ref-Timer"}
                   </button>
                </div>
              </div>
            </div>

            {/* Tech Brief */}
            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col gap-4">
               <div className="flex items-center gap-2 text-zinc-200">
                  <Info size={16} className="text-rose-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Internal Mechanics</h3>
               </div>
               <p className="text-[11px] text-zinc-500 leading-relaxed uppercase tracking-tighter">
                  `useRef` returns a plain JavaScript object that persists for the lifetime of the component. Updating `.current` does NOT trigger re-renders, making it perfect for storing IDs, DOM nodes, or frequency counters.
               </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
