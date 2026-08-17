"use client";

import React from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { StatCounter } from "@/components/ui/stat-counter";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Target,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";

export function OverviewMetrics() {
  const { family, expenses, goals, investments, currency, currencySymbol } = useFinFam();

  // Metrics calculations
  const totalWalletBalance = family.members.reduce((acc, curr) => acc + curr.walletBalance, 0);
  const totalInvestments = investments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalNetWorth = totalWalletBalance + totalInvestments;

  const totalMonthlyIncome = 240000; // Household incoming flow
  const totalMonthlyExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalMonthlySavings = goals.reduce((acc, curr) => acc + curr.currentAmount, 0);
  const totalTargetSavings = goals.reduce((acc, curr) => acc + curr.targetAmount, 0);

  const budgetUsedPercentage = Math.min(100, Math.round((totalMonthlyExpenses / family.totalBudget) * 100));
  const savingsGoalPercentage = Math.min(100, Math.round((totalMonthlySavings / (totalTargetSavings || 1)) * 100));

  return (
    <div className="space-y-6">
      {/* 4 Top Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Family Net Worth */}
        <motion.div
          whileHover={{ y: -3 }}
          className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-xl group hover:border-emerald-500/30 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Total Net Worth</span>
            <div className="p-2 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white tracking-tight">
            <StatCounter
              value={totalNetWorth}
              isCurrency={true}
              currency={currency}
              prefix={currencySymbol}
            />
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-400">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+14.2% this quarter</span>
          </div>
        </motion.div>

        {/* Monthly Household Income */}
        <motion.div
          whileHover={{ y: -3 }}
          className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-xl group hover:border-blue-500/30 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Monthly Income</span>
            <div className="p-2 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white tracking-tight">
            <StatCounter
              value={totalMonthlyIncome}
              isCurrency={true}
              currency={currency}
              prefix={currencySymbol}
            />
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-slate-400">
            <span>Rajesh & Priya Combined</span>
          </div>
        </motion.div>

        {/* Monthly Outflow / Expenses */}
        <motion.div
          whileHover={{ y: -3 }}
          className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-xl group hover:border-rose-500/30 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Month Expenses</span>
            <div className="p-2 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <ArrowDownRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-400 tracking-tight">
            <StatCounter
              value={totalMonthlyExpenses}
              isCurrency={true}
              currency={currency}
              prefix={currencySymbol}
            />
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-slate-400">
            <span>{expenses.length} transactions logged</span>
          </div>
        </motion.div>

        {/* Savings Goals Funded */}
        <motion.div
          whileHover={{ y: -3 }}
          className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-xl group hover:border-purple-500/30 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Goals Progress</span>
            <div className="p-2 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-400 tracking-tight">
            <span>{savingsGoalPercentage}%</span>
            <span className="text-xs font-normal text-slate-400 ml-2">
              ({goals.length} Goals Active)
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-400">
            <span>{formatCurrency(totalMonthlySavings, currency, currencySymbol)} saved</span>
          </div>
        </motion.div>
      </div>

      {/* Monthly Budget Burn-rate Bar */}
      <div className="p-5 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white">Monthly Household Budget Status</span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                budgetUsedPercentage > 85
                  ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                  : budgetUsedPercentage > 60
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              }`}
            >
              {budgetUsedPercentage}% Utilized
            </span>
          </div>
          <div className="text-xs text-slate-400">
            <span className="text-white font-bold">
              {formatCurrency(totalMonthlyExpenses, currency, currencySymbol)}
            </span>{" "}
            spent of{" "}
            <span className="text-slate-300 font-semibold">
              {formatCurrency(family.totalBudget, currency, currencySymbol)}
            </span>{" "}
            cap
          </div>
        </div>

        {/* Progress Bar with Color Thresholds */}
        <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden p-0.5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${budgetUsedPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${
              budgetUsedPercentage > 85
                ? "bg-gradient-to-r from-rose-500 to-red-600"
                : budgetUsedPercentage > 60
                ? "bg-gradient-to-r from-amber-500 to-orange-500"
                : "bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-500"
            }`}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span>Safe Zone (0-60%)</span>
          <span>Caution (60-85%)</span>
          <span>Critical Threshold (85%+)</span>
        </div>
      </div>
    </div>
  );
}
