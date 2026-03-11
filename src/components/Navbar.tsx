"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers, Activity, Zap, Home, Sparkles, Wallet, MonitorPlay, Brain, MousePointer2 } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "useState", path: "/usestate", icon: <Layers size={18} /> },
    { name: "useEffect", path: "/useeffect", icon: <Activity size={18} /> },
    { name: "useContext", path: "/usecontext", icon: <Sparkles size={18} /> },
    { name: "useReducer", path: "/usereducer", icon: <Wallet size={18} /> },
    { name: "useRef", path: "/useref", icon: <MonitorPlay size={18} /> },
    { name: "useMemo", path: "/usememo", icon: <Brain size={18} /> },
    { name: "useCallback", path: "/usecallback", icon: <MousePointer2 size={18} /> },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg">
      <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/5 rounded-2xl p-2 flex items-center justify-between shadow-2xl shadow-indigo-500/10">
        <Link href="/" className="flex items-center gap-2 px-4 py-2 hover:bg-white/5 rounded-xl transition-colors group">
          <div className="h-6 w-6 bg-indigo-500 rounded-lg flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform">
            <Zap size={14} strokeWidth={3} />
          </div>
          <span className="text-sm font-black tracking-tighter text-white uppercase italic">Hooks</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-white/10 text-white border border-white/10 shadow-inner shadow-white/5"
                    : "text-zinc-500 hover:text-zinc-200 hover:bg-white/5"
                }`}
              >
                <span className={isActive ? "text-indigo-400" : ""}>{item.icon}</span>
                <span className="hidden sm:inline">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
