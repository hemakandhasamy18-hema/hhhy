"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { MemberSwitcher } from "./member-switcher";
import { NotificationPopover } from "./notification-popover";
import {
  Sparkles,
  Plus,
  Mic,
  Camera,
  Search,
  DollarSign,
  Globe,
  SlidersHorizontal,
} from "lucide-react";

interface HeaderProps {
  onOpenAddExpense?: () => void;
  onOpenVoiceExpense?: () => void;
  onOpenReceiptScan?: () => void;
}

export function Header({ onOpenAddExpense, onOpenVoiceExpense, onOpenReceiptScan }: HeaderProps) {
  const { family, currentScreen, setCurrentScreen, currency, currencySymbol, setCurrency } = useFinFam();
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);

  const currencies = [
    { code: "INR", symbol: "₹", name: "Indian Rupee" },
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
    { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
  ];

  return (
    <header className="sticky top-0 z-30 w-full bg-slate-950/80 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-3.5">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Brand & Active Family */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div
            onClick={() => setCurrentScreen("dashboard")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-blue-600 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <span className="text-xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  F
                </span>
              </div>
            </div>
            <div className="hidden min-[400px]:block">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white tracking-tight">FinFam</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-blue-500/20 text-emerald-400 border border-emerald-500/30 font-semibold uppercase tracking-wider">
                  AI 2.0
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium truncate max-w-[140px] sm:max-w-[200px]">
                {family.name}
              </p>
            </div>
          </div>
        </div>

        {/* Center Quick Actions for Desktop */}
        <div className="hidden lg:flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/10">
          <button
            onClick={onOpenAddExpense}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-all shadow-md shadow-emerald-500/20"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Expense</span>
          </button>

          <button
            onClick={onOpenVoiceExpense}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white font-medium text-xs transition-colors"
          >
            <Mic className="w-3.5 h-3.5 text-emerald-400" />
            <span>Voice</span>
          </button>

          <button
            onClick={onOpenReceiptScan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white font-medium text-xs transition-colors"
          >
            <Camera className="w-3.5 h-3.5 text-blue-400" />
            <span>OCR Scan</span>
          </button>

          <button
            onClick={() => setCurrentScreen("ai")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-300 font-medium text-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Ask FinFam AI</span>
          </button>
        </div>

        {/* Right Actions: Currency Selector, Notification Popover, Member Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowCurrencyModal(!showCurrencyModal)}
              className="flex items-center gap-1 px-2.5 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-colors"
              title="Change Currency"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>{currencySymbol}</span>
            </button>

            {showCurrencyModal && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowCurrencyModal(false)} />
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-slate-900 border border-white/15 shadow-2xl p-1.5 z-50">
                  <div className="px-2 py-1 text-[11px] font-semibold text-slate-400 border-b border-white/10 mb-1">
                    Select Currency
                  </div>
                  {currencies.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => {
                        setCurrency(c.code, c.symbol);
                        setShowCurrencyModal(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs ${
                        currency === c.code ? "bg-emerald-500/20 text-emerald-400 font-semibold" : "text-slate-300 hover:bg-white/5"
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className="font-mono">{c.symbol}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <NotificationPopover />

          <MemberSwitcher />
        </div>
      </div>
    </header>
  );
}
