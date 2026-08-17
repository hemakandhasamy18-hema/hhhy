"use client";

import React from "react";
import { useFinFam, AppScreen } from "@/lib/store";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Target,
  CalendarDays,
  TrendingUp,
  Sparkles,
  BarChart3,
  Bell,
  Settings,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  id: AppScreen;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  highlight?: boolean;
}

export function Sidebar() {
  const { currentScreen, setCurrentScreen, healthScore, notifications, bills } = useFinFam();

  const pendingBillsCount = bills.filter((b) => b.status === "PENDING").length;
  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;

  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "expenses", label: "Expenses & Splits", icon: Receipt },
    { id: "wallet", label: "Family Wallet", icon: Wallet },
    { id: "goals", label: "Savings Goals", icon: Target },
    {
      id: "bills",
      label: "Bills & Recurring",
      icon: CalendarDays,
      badge: pendingBillsCount > 0 ? pendingBillsCount : undefined,
    },
    { id: "investments", label: "Investments & SIP", icon: TrendingUp },
    { id: "ai", label: "AI Financial Coach", icon: Sparkles, highlight: true },
    { id: "analytics", label: "Analytics & Reports", icon: BarChart3 },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      badge: unreadNotifCount > 0 ? unreadNotifCount : undefined,
    },
    { id: "settings", label: "Settings & Family", icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-72 shrink-0 min-h-[calc(100vh-65px)] bg-slate-950/40 border-r border-white/10 p-4 space-y-6">
      {/* Navigation List */}
      <div className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl font-medium text-sm transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-emerald-500/20 to-blue-500/10 text-emerald-400 border border-emerald-500/30 shadow-lg shadow-emerald-500/10"
                  : item.highlight
                  ? "text-purple-300 hover:bg-purple-500/10 border border-purple-500/20"
                  : "text-slate-300 hover:bg-white/5 hover:text-white border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-5 h-5 ${
                    isActive
                      ? "text-emerald-400"
                      : item.highlight
                      ? "text-purple-400"
                      : "text-slate-400"
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.id === "bills"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* AI Financial Health Score Card */}
      <div
        onClick={() => setCurrentScreen("ai")}
        className="cursor-pointer p-4 rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-900/60 border border-emerald-500/30 shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all"
      >
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-colors" />

        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Health Score</span>
          </div>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            {healthScore.grade}
          </span>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-white">{healthScore.score}</span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>

        {/* Mini progress bar */}
        <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${healthScore.score}%` }}
          />
        </div>

        <div className="flex items-center justify-between mt-3 text-[11px] text-slate-400 group-hover:text-emerald-300 transition-colors">
          <span>AI Audit: Optimized</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </aside>
  );
}
