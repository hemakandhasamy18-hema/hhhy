"use client";

import React from "react";
import { useFinFam } from "@/lib/store";
import { Sparkles, ArrowRight, TrendingUp, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export function AIInsightBanner() {
  const { setCurrentScreen, currencySymbol, expenses } = useFinFam();

  const foodSpend = expenses
    .filter((e) => e.category === "FOOD" || e.category === "ENTERTAINMENT")
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl p-4 sm:p-5 bg-gradient-to-r from-purple-950/60 via-slate-900/80 to-blue-950/60 border border-purple-500/30 backdrop-blur-xl shadow-xl"
    >
      <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-purple-500/10 to-transparent pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 shrink-0">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                FinFam AI Intelligence
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium border border-emerald-500/30">
                Live Audit
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 font-medium">
              💡 Dining & Leisure spend is at{" "}
              <span className="text-amber-400 font-bold">
                {currencySymbol}
                {foodSpend.toLocaleString("en-IN")}
              </span>
              . Shifting 1 dinner out this week will boost your Bali Vacation goal by{" "}
              <span className="text-emerald-400 font-bold">+₹3,500</span>.
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentScreen("ai")}
          className="w-full sm:w-auto px-4 py-2 rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-white border border-purple-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-all shrink-0 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Consult AI Coach</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
