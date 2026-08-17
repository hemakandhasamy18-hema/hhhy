"use client";

import React from "react";
import { Plus, Camera, Mic, Split, Send, Sparkles, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface QuickActionsDockProps {
  onOpenAddExpense: () => void;
  onOpenReceiptScan: () => void;
  onOpenVoiceExpense: () => void;
  onOpenSplitExpense: () => void;
  onOpenTransfer: () => void;
  onOpenAIChat: () => void;
  onOpenBills: () => void;
}

export function QuickActionsDock({
  onOpenAddExpense,
  onOpenReceiptScan,
  onOpenVoiceExpense,
  onOpenSplitExpense,
  onOpenTransfer,
  onOpenAIChat,
  onOpenBills,
}: QuickActionsDockProps) {
  const actions = [
    {
      label: "Log Expense",
      icon: Plus,
      onClick: onOpenAddExpense,
      color: "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/25",
      isPrimary: true,
    },
    {
      label: "Scan Receipt",
      icon: Camera,
      onClick: onOpenReceiptScan,
      color: "bg-blue-500/15 hover:bg-blue-500/25 text-blue-400 border border-blue-500/30",
    },
    {
      label: "Voice Log",
      icon: Mic,
      onClick: onOpenVoiceExpense,
      color: "bg-teal-500/15 hover:bg-teal-500/25 text-teal-400 border border-teal-500/30",
    },
    {
      label: "Split Bill",
      icon: Split,
      onClick: onOpenSplitExpense,
      color: "bg-purple-500/15 hover:bg-purple-500/25 text-purple-400 border border-purple-500/30",
    },
    {
      label: "Send Allowance",
      icon: Send,
      onClick: onOpenTransfer,
      color: "bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30",
    },
    {
      label: "Pay Bills",
      icon: Calendar,
      onClick: onOpenBills,
      color: "bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30",
    },
  ];

  return (
    <div className="p-4 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-xl">
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-bold text-white uppercase tracking-wider">Quick Actions</span>
        <span className="text-[11px] text-slate-400">Instant shortcuts</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {actions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={action.onClick}
              className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-2 text-center transition-all ${
                action.color
              } ${action.isPrimary ? "font-bold shadow-lg" : "font-medium"}`}
            >
              <Icon className={`w-5 h-5 ${action.isPrimary ? "stroke-[2.5]" : ""}`} />
              <span className="text-xs">{action.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
