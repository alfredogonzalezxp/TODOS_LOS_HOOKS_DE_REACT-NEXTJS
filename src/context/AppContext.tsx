"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Theme = "dark" | "midnight" | "emerald";
type Accent = "indigo" | "emerald" | "rose" | "amber";

interface AppContextType {
  theme: Theme;
  accent: Accent;
  userName: string;
  setTheme: (t: Theme) => void;
  setAccent: (a: Accent) => void;
  setUserName: (n: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [accent, setAccent] = useState<Accent>("indigo");
  const [userName, setUserName] = useState("Developer");

  return (
    <AppContext.Provider value={{ theme, accent, userName, setTheme, setAccent, setUserName }}>
      <div className={`theme-${theme} accent-${accent}`}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
