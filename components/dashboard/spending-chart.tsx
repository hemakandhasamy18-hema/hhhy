"use client";

import React, { useState, useEffect } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, getCategoryBadgeColor } from "@/lib/utils";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

export function SpendingChart() {
  const { expenses, currencySymbol, currency } = useFinFam();
  const [isMounted, setIsMounted] = useState(false);
  const [chartType, setChartType] = useState<"area" | "bar">("area");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Weekly aggregate data
  const weeklyData = [
    { day: "Mon", spent: 3400, budget: 5000 },
    { day: "Tue", spent: 1850, budget: 5000 },
    { day: "Wed", spent: 6990, budget: 5000 },
    { day: "Thu", spent: 2199, budget: 5000 },
    { day: "Fri", spent: 4200, budget: 5000 },
    { day: "Sat", spent: 8500, budget: 6000 },
    { day: "Sun", spent: 5600, budget: 6000 },
  ];

  // Category Aggregation
  const categoryMap: Record<string, number> = {};
  expenses.forEach((e) => {
    categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
  });

  const categoryColors: Record<string, string> = {
    FOOD: "#10B981", // Emerald
    TRANSPORT: "#3B82F6", // Blue
    SHOPPING: "#8B5CF6", // Purple
    EDUCATION: "#F59E0B", // Amber
    MEDICAL: "#F43F5E", // Rose
    ENTERTAINMENT: "#EC4899", // Pink
    UTILITIES: "#06B6D4", // Cyan
    HOUSING: "#6366F1", // Indigo
    OTHER: "#64748B", // Slate
  };

  const categoryData = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    value: categoryMap[cat],
    color: categoryColors[cat] || "#64748B",
  }));

  const totalSpent = expenses.reduce((a, b) => a + b.amount, 0);

  if (!isMounted) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-72 rounded-3xl bg-slate-900/60 animate-pulse" />
        <div className="h-72 rounded-3xl bg-slate-900/60 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Weekly Spending Trend Chart */}
      <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Weekly Spending Telemetry</h3>
            <p className="text-xs text-slate-400 mt-0.5">Family outflow vs daily budget limits</p>
          </div>
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-2xl border border-white/10 self-start sm:self-auto">
            <button
              onClick={() => setChartType("area")}
              className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                chartType === "area"
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Smooth Wave
            </button>
            <button
              onClick={() => setChartType("bar")}
              className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                chartType === "bar"
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Bar View
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "area" ? (
              <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="budgetGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "16px",
                    color: "#F8FAFC",
                    fontSize: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.5)",
                  }}
                  formatter={(value: any) => [formatCurrency(Number(value), currency, currencySymbol), "Amount"]}
                />
                <Area
                  type="monotone"
                  dataKey="spent"
                  name="Spent"
                  stroke="#10B981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#spendGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="budget"
                  name="Limit"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#budgetGrad)"
                />
              </AreaChart>
            ) : (
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "16px",
                    color: "#F8FAFC",
                    fontSize: "12px",
                  }}
                  formatter={(value: any) => [formatCurrency(Number(value), currency, currencySymbol), "Spent"]}
                />
                <Bar dataKey="spent" fill="#10B981" radius={[8, 8, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown Donut */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">Expense Categories</h3>
          <p className="text-xs text-slate-400 mt-0.5">Distribution across family categories</p>
        </div>

        <div className="h-44 relative my-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={72}
                paddingAngle={4}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.95)",
                  borderColor: "rgba(255, 255, 255, 0.15)",
                  borderRadius: "14px",
                  fontSize: "11px",
                }}
                formatter={(value: any) => [formatCurrency(Number(value), currency, currencySymbol), "Spent"]}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Total */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] uppercase font-semibold text-slate-400">Total</span>
            <span className="text-xs font-bold text-white">
              {formatCurrency(totalSpent, currency, currencySymbol)}
            </span>
          </div>
        </div>

        {/* Legend List */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
          {categoryData.slice(0, 4).map((cat) => (
            <div key={cat.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
              <div className="truncate">
                <p className="text-[11px] font-medium text-slate-300 truncate">{cat.name}</p>
                <p className="text-[10px] text-slate-400 font-mono">
                  {Math.round((cat.value / (totalSpent || 1)) * 100)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
