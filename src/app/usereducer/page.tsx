"use client";

import React, { useReducer, useState } from "react";
import { Wallet, TrendingUp, TrendingDown, Trash2, RotateCcw, Plus, ReceiptText, PieChart } from "lucide-react";

interface Transaction {
  id: number;
  text: string;
  amount: number;
  type: "income" | "expense";
}

interface State {
  transactions: Transaction[];
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}

type Action =
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: number }
  | { type: "RESET_LEDGER" };

const initialState: State = {
  transactions: [
    { id: 1, text: "Project Bonus", amount: 1500, type: "income" },
    { id: 2, text: "Cloud Subscriptions", amount: 120, type: "expense" },
  ],
  totalBalance: 1380,
  totalIncome: 1500,
  totalExpense: 120,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TRANSACTION": {
      const newTransactions = [action.payload, ...state.transactions];
      const income = action.payload.type === "income" ? state.totalIncome + action.payload.amount : state.totalIncome;
      const expense = action.payload.type === "expense" ? state.totalExpense + action.payload.amount : state.totalExpense;
      return {
        transactions: newTransactions,
        totalIncome: income,
        totalExpense: expense,
        totalBalance: income - expense,
      };
    }
    case "DELETE_TRANSACTION": {
      const transactionToDelete = state.transactions.find(t => t.id === action.payload);
      if (!transactionToDelete) return state;

      const newTransactions = state.transactions.filter(t => t.id !== action.payload);
      const income = transactionToDelete.type === "income" ? state.totalIncome - transactionToDelete.amount : state.totalIncome;
      const expense = transactionToDelete.type === "expense" ? state.totalExpense - transactionToDelete.amount : state.totalExpense;
      return {
        transactions: newTransactions,
        totalIncome: income,
        totalExpense: expense,
        totalBalance: income - expense,
      };
    }
    case "RESET_LEDGER":
      return {
        transactions: [],
        totalBalance: 0,
        totalIncome: 0,
        totalExpense: 0,
      };
    default:
      return state;
  }
}

export default function UseReducerPage() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("income");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text || !amount) return;

    dispatch({
      type: "ADD_TRANSACTION",
      payload: {
        id: Date.now(),
        text,
        amount: parseFloat(amount),
        type,
      },
    });

    setText("");
    setAmount("");
  };

  return (
    <div className="min-h-screen bg-[#0d0e12] text-zinc-100 selection:bg-indigo-500/30 font-sans pb-20 transition-colors duration-700">
      <main className="relative max-w-4xl mx-auto pt-28 px-6">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-2 w-2 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs">Deterministic State</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
              Ledger Pro <span className="text-amber-500/80 italic">useReducer</span>
            </h1>
          </div>
          <button 
            onClick={() => dispatch({ type: "RESET_LEDGER" })}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/10 transition-all active:scale-95"
          >
            <RotateCcw size={14} /> Reset Ledger
          </button>
        </header>

        {/* Balance Overview */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <Wallet size={16} />
              <span className="text-[10px] uppercase font-black tracking-widest">Total Balance</span>
            </div>
            <div className={`text-3xl font-black ${state.totalBalance >= 0 ? "text-white" : "text-rose-400"}`}>
              ${state.totalBalance.toLocaleString()}
            </div>
          </div>
          <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-emerald-500/60 mb-2">
              <TrendingUp size={16} />
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-600">Monthly Income</span>
            </div>
            <div className="text-3xl font-black text-emerald-400">+${state.totalIncome.toLocaleString()}</div>
          </div>
          <div className="p-6 rounded-3xl bg-rose-500/5 border border-rose-500/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-rose-500/60 mb-2">
              <TrendingDown size={16} />
              <span className="text-[10px] uppercase font-black tracking-widest text-rose-600">Accumulated Expenses</span>
            </div>
            <div className="text-3xl font-black text-rose-400">-${state.totalExpense.toLocaleString()}</div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Action Panel */}
          <section className="lg:col-span-4 space-y-4">
            <form onSubmit={handleSubmit} className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-xl space-y-4">
              <div className="flex items-center gap-2 mb-2 text-zinc-500">
                <Plus size={16} />
                <h2 className="text-xs font-bold uppercase tracking-widest">Add Entry</h2>
              </div>
              
              <input
                type="text"
                placeholder="Description"
                className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-3 px-4 outline-none focus:border-amber-500/30 transition-all text-sm"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              
              <input
                type="number"
                placeholder="Amount"
                className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-3 px-4 outline-none focus:border-amber-500/30 transition-all text-sm"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <div className="flex p-1 bg-zinc-950/50 rounded-xl border border-white/5 h-12">
                <button
                  type="button"
                  onClick={() => setType("income")}
                  className={`flex-1 rounded-lg text-xs font-bold transition-all ${type === "income" ? "bg-emerald-500/20 text-emerald-400" : "text-zinc-600 hover:text-zinc-400"}`}
                >
                  Income
                </button>
                <button
                  type="button"
                  onClick={() => setType("expense")}
                  className={`flex-1 rounded-lg text-xs font-bold transition-all ${type === "expense" ? "bg-rose-500/20 text-rose-400" : "text-zinc-600 hover:text-zinc-400"}`}
                >
                  Expense
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-amber-950 font-black rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-amber-500/10"
              >
                Execute Dispatch
              </button>
            </form>

            <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 flex items-start gap-3">
              <PieChart size={18} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-amber-500/80 font-medium leading-relaxed uppercase tracking-tighter">
                Reducer complexity: {state.transactions.length > 5 ? "Elevated" : "Stable"} // Actions are processed through a centralized state machine.
              </p>
            </div>
          </section>

          {/* History */}
          <section className="lg:col-span-8 flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-2 text-zinc-500 px-2">
              <ReceiptText size={16} />
              <h2 className="text-xs font-bold uppercase tracking-widest">Transaction Immutable History</h2>
            </div>
            
            {state.transactions.length > 0 ? (
              state.transactions.map((t) => (
                <div key={t.id} className="group flex items-center justify-between p-5 bg-zinc-900/30 border border-white/5 rounded-2xl hover:bg-zinc-800/40 transition-all group duration-300">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-zinc-200">{t.text}</span>
                    <span className="text-[10px] text-zinc-600 font-mono italic">TRX_{t.id}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-lg font-black ${t.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                      {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString()}
                    </span>
                    <button 
                      onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                      className="opacity-0 group-hover:opacity-100 p-2 text-zinc-600 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-white/5 rounded-3xl opacity-20 italic text-sm">
                Queue empty. Waiting for ledger entries...
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
