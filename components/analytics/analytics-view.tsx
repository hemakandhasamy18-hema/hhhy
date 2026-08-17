"use client";

import React, { useState, useEffect } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { exportFinancialReportPDF, exportExpensesCSV } from "@/lib/pdf-export";
import {
  BarChart3,
  FileText,
  FileSpreadsheet,
  Download,
  Calendar,
  ArrowUpRight,
  TrendingUp,
  PieChart as PieIcon,
  Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

export function AnalyticsView() {
  const { family, expenses, goals, investments, currency, currencySymbol } = useFinFam();
  const [isMounted, setIsMounted] = useState(false);
  const [timeframe, setTimeframe] = useState<"WEEKLY" | "MONTHLY" | "YEARLY">("MONTHLY");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const monthlyComparisonData = [
    { month: "Mar", income: 210000, expense: 98000, savings: 52000 },
    { month: "Apr", income: 210000, expense: 112000, savings: 48000 },
    { month: "May", income: 220000, expense: 104000, savings: 56000 },
    { month: "Jun", income: 230000, expense: 128000, savings: 52000 },
    { month: "Jul", income: 240000, expense: 118000, savings: 62000 },
    { month: "Aug (Live)", income: 240000, expense: 78000, savings: 72000 },
  ];

  const memberSpendData = family.members.map((m) => {
    const spent = expenses.filter((e) => e.userId === m.id).reduce((s, e) => s + e.amount, 0);
    return {
      name: m.name.split(" ")[0],
      spent,
      balance: m.walletBalance,
    };
  });

  const totalSpent = expenses.reduce((a, b) => a + b.amount, 0);
  const totalInvested = investments.reduce((a, b) => a + b.currentValue, 0);

  return (
    <div className="space-y-6">
      {/* Banner & Export Triggers */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Financial Analytics & Reports
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Visual trends, income-expense ratio audits & instant PDF statement exports
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => exportFinancialReportPDF(family, expenses, goals, investments)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>Download PDF Statement</span>
          </button>
          <button
            onClick={() => exportExpensesCSV(family, expenses)}
            className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Timeframe selector bar */}
      <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-white/10">
        <span className="text-xs font-semibold text-slate-300 pl-2">Report Timeline</span>
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl">
          {(["WEEKLY", "MONTHLY", "YEARLY"] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                timeframe === tf
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tf.charAt(0) + tf.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Income vs Expenses Comparative Bar Chart */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Cash Flow: Inflow vs Outflow Trends
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Household incoming earnings vs essential expenses vs savings
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-blue-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Income
            </span>
            <span className="flex items-center gap-1.5 text-rose-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Expenses
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Savings
            </span>
          </div>
        </div>

        <div className="h-72 w-full pt-2">
          {isMounted && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyComparisonData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "16px",
                    color: "#F8FAFC",
                    fontSize: "12px",
                  }}
                  formatter={(val: any) => [formatCurrency(Number(val), currency, currencySymbol), ""]}
                />
                <Bar dataKey="income" name="Income" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                <Bar dataKey="savings" name="Savings" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Member Spending Breakdown */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            Family Member Contribution & Spend Share
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Individual ledger usage</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {memberSpendData.map((m) => {
            const memberObj = family.members.find((f) => f.name.startsWith(m.name))!;
            return (
              <div
                key={m.name}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={memberObj?.avatar}
                    alt={m.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{m.name}</h4>
                    <span className="text-[10px] text-slate-400">{memberObj?.role}</span>
                  </div>
                </div>

                <div className="space-y-1 pt-1 border-t border-white/10">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Total Spent:</span>
                    <span className="font-bold text-rose-400">
                      {formatCurrency(m.spent, currency, currencySymbol)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Current Balance:</span>
                    <span className="font-bold text-emerald-400">
                      {formatCurrency(m.balance, currency, currencySymbol)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
