"use client";

import React from "react";
import { useFinFam, AppScreen } from "@/lib/store";
import {
  LayoutDashboard,
  Receipt,
  Plus,
  Target,
  Sparkles,
  Wallet,
} from "lucide-react";

interface MobileNavBarProps {
  onOpenAddExpense: () => void;
}

export function MobileNavBar({ onOpenAddExpense }: MobileNavBarProps) {
  const { currentScreen, setCurrentScreen } = useFinFam();

  const navItems: { id: AppScreen; label: string; icon: React.ElementType }[] = [
    { id: "dashboard", label: "Home", icon: LayoutDashboard },
    { id: "expenses", label: "Expenses", icon: Receipt },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "goals", label: "Goals", icon: Target },
    { id: "ai", label: "FinAI", icon: Sparkles },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-2xl border-t border-white/10 px-4 py-2">
      <div className="flex items-center justify-around relative">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;

          // Place floating FAB in the center
          if (idx === 2) {
            return (
              <React.Fragment key="center_group">
                <button
                  onClick={onOpenAddExpense}
                  className="-mt-7 w-13 h-13 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-500 to-blue-600 p-3 text-slate-950 shadow-xl shadow-emerald-500/30 active:scale-95 transition-transform flex items-center justify-center border-4 border-slate-950"
                  aria-label="Add Expense"
                >
                  <Plus className="w-6 h-6 stroke-[3]" />
                </button>

                <button
                  onClick={() => setCurrentScreen(item.id)}
                  className={`flex flex-col items-center py-1 px-2 rounded-xl transition-colors ${
                    isActive ? "text-emerald-400 font-semibold" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Icon className="w-5 h-5 mb-0.5" />
                  <span className="text-[10px]">{item.label}</span>
                </button>
              </React.Fragment>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex flex-col items-center py-1 px-2 rounded-xl transition-colors ${
                isActive ? "text-emerald-400 font-semibold" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
