"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, formatDate, getCategoryBadgeColor } from "@/lib/utils";
import {
  Mic,
  Split,
  Receipt,
  Trash2,
  ExternalLink,
  ChevronRight,
  Search,
  Filter,
} from "lucide-react";
import { Expense } from "@/lib/types";

interface RecentTransactionsProps {
  onViewAll?: () => void;
  onSelectExpense?: (expense: Expense) => void;
}

export function RecentTransactions({ onViewAll, onSelectExpense }: RecentTransactionsProps) {
  const { expenses, deleteExpense, currency, currencySymbol } = useFinFam();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const filtered = expenses.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.notes && e.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "ALL" || e.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">Recent Family Transactions</h3>
          <p className="text-xs text-slate-400 mt-0.5">Live unified multi-member ledger</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 w-36 sm:w-48"
            />
          </div>

          {onViewAll && (
            <button
              onClick={onViewAll}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-emerald-400 text-xs font-semibold flex items-center gap-1 transition-colors shrink-0"
            >
              <span>View Hub</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Transaction List */}
      <div className="divide-y divide-white/5 space-y-2">
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-slate-400 text-xs">
            <Receipt className="w-8 h-8 mx-auto mb-2 text-slate-600" />
            No matching transactions found.
          </div>
        ) : (
          filtered.slice(0, 6).map((expense) => {
            const badge = getCategoryBadgeColor(expense.category);
            return (
              <div
                key={expense.id}
                onClick={() => onSelectExpense && onSelectExpense(expense)}
                className="pt-3 first:pt-0 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.02] p-2 rounded-2xl transition-colors group cursor-pointer"
              >
                {/* Left: Avatar + Details */}
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="relative shrink-0">
                    <img
                      src={expense.userAvatar}
                      alt={expense.userName}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
                    />
                    {expense.isVoiceLogged && (
                      <div className="absolute -bottom-1 -right-1 bg-teal-500 rounded-full p-0.5 shadow-sm text-slate-950" title="Voice Logged">
                        <Mic className="w-2.5 h-2.5" />
                      </div>
                    )}
                    {expense.isSplit && (
                      <div className="absolute -bottom-1 -right-1 bg-purple-500 rounded-full p-0.5 shadow-sm text-white" title="Split Bill">
                        <Split className="w-2.5 h-2.5" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-semibold text-white truncate">
                        {expense.title}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {expense.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 flex-wrap">
                      <span className="font-medium text-slate-300">{expense.userName}</span>
                      <span>•</span>
                      <span>{formatDate(expense.date)}</span>
                      <span>•</span>
                      <span>{expense.paymentMethod}</span>
                      {expense.receiptUrl && (
                        <span className="text-emerald-400 font-medium flex items-center gap-0.5">
                          • <Receipt className="w-3 h-3" /> Receipt attached
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Amount & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-auto shrink-0">
                  <div className="text-right">
                    <span className="text-sm sm:text-base font-bold text-rose-400">
                      -{formatCurrency(expense.amount, currency, currencySymbol)}
                    </span>
                    {expense.isSplit && expense.splitDetails && (
                      <p className="text-[10px] text-purple-300">
                        Split ({expense.splitDetails.length} members)
                      </p>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteExpense(expense.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-all"
                    title="Delete expense"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
