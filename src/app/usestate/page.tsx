"use client";

import { useState } from "react";
import { Plus, Trash2, CheckCircle, Circle, Briefcase, Calendar, Star } from "lucide-react";

interface Task {
  id: number;
  text: string;
  completed: boolean;
  category: "work" | "personal" | "urgent";
}

export default function UseStatePage() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Design modern dashboard UI", completed: true, category: "work" },
    { id: 2, text: "Implement useState hook example", completed: false, category: "urgent" },
    { id: 3, text: "Review Tailwind v4 documentation", completed: false, category: "personal" },
  ]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const task: Task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      category: "work",
    };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0f1115] text-zinc-100 selection:bg-indigo-500/30 font-sans pb-20">
      <main className="relative max-w-2xl mx-auto pt-28 px-6">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-1 bg-indigo-500 rounded-full" />
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs">Hooks Case Study</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
            useState Management
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed max-w-lg">
            A professional demonstration of real-time state manipulation, filtering, and interactive UI updates.
          </p>
        </header>

        {/* Action Tray */}
        <section className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 backdrop-blur-xl mb-8">
          <form onSubmit={addTask} className="flex gap-3">
            <div className="relative flex-1 group">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Assign a new task..."
                className="w-full bg-zinc-950/50 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 transition-all placeholder:text-zinc-600"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95 flex items-center justify-center"
            >
              <Plus size={22} strokeWidth={2.5} />
            </button>
          </form>

          <div className="flex gap-2 mt-6">
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === f
                  ? "bg-white/10 text-white border border-white/20"
                  : "text-zinc-500 hover:text-zinc-300"
                  }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </section>

        {/* Task List */}
        <section className="space-y-3">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center gap-4 bg-zinc-900/30 hover:bg-zinc-800/40 border border-white/5 rounded-xl p-4 transition-all duration-300"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`transition-colors ${task.completed ? "text-indigo-400 scale-110" : "text-zinc-600 hover:text-zinc-400"
                    }`}
                >
                  {task.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
                </button>
                
                <div className="flex-1 min-w-0">
                  <p className={`truncate font-medium transition-all ${task.completed ? "text-zinc-600 line-through" : "text-zinc-200"
                    }`}>
                    {task.text}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    {task.category === "work" && <Briefcase size={12} className="text-zinc-500" />}
                    {task.category === "personal" && <Calendar size={12} className="text-zinc-500" />}
                    {task.category === "urgent" && <Star size={12} className="text-zinc-500" />}
                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">
                      {task.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 p-2 transition-all p-2 rounded-lg hover:bg-red-400/10"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-2xl">
              <p className="text-zinc-600 italic">No tasks found in this view.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
