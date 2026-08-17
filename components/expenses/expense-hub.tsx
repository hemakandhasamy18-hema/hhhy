"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, formatDate, getCategoryBadgeColor } from "@/lib/utils";
import { exportExpensesCSV } from "@/lib/pdf-export";
import {
  Plus,
  Camera,
  Mic,
  Split,
  Download,
  Search,
  Filter,
  Trash2,
  Receipt,
  FileSpreadsheet,
  Calendar,
} from "lucide-react";
import { ExpenseCategory, Expense } from "@/lib/types";

interface ExpenseHubProps {
  onOpenAddExpense: () => void;
  onOpenReceiptScan: () => void;
  onOpenVoiceExpense: () => void;
  onOpenSplitExpense: () => void;
}

export function ExpenseHub({
  onOpenAddExpense,
  onOpenReceiptScan,
  onOpenVoiceExpense,
  onOpenSplitExpense,
}: ExpenseHubProps) {
  const { family, expenses, deleteExpense, currency, currencySymbol } = useFinFam();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedMember, setSelectedMember] = useState<string>("ALL");
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

  const categories = [
    "ALL",
    "FOOD",
    "TRANSPORT",
    "SHOPPING",
    "EDUCATION",
    "MEDICAL",
    "ENTERTAINMENT",
    "UTILITIES",
    "HOUSING",
  ];

  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.notes && e.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === "ALL" || e.category === selectedCategory;
    const matchesMember = selectedMember === "ALL" || e.userId === selectedMember;
    return matchesSearch && matchesCat && matchesMember;
  });

  const totalFilteredSpend = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const avgSpend = filteredExpenses.length ? Math.round(totalFilteredSpend / filteredExpenses.length) : 0;

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Trigger Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Expense Management Hub</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time multi-member ledger with AI OCR receipts & voice categorization
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onOpenAddExpense}
            className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Expense</span>
          </button>
          <button
            onClick={onOpenReceiptScan}
            className="px-3.5 py-2.5 rounded-2xl bg-blue-500/15 hover:bg-blue-500/25 text-blue-400 border border-blue-500/30 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>OCR Scan</span>
          </button>
          <button
            onClick={onOpenVoiceExpense}
            className="px-3.5 py-2.5 rounded-2xl bg-teal-500/15 hover:bg-teal-500/25 text-teal-400 border border-teal-500/30 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Voice</span>
          </button>
          <button
            onClick={onOpenSplitExpense}
            className="px-3.5 py-2.5 rounded-2xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-400 border border-purple-500/30 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Split className="w-3.5 h-3.5" />
            <span>Split Bill</span>
          </button>
          <button
            onClick={() => exportExpensesCSV(family, filteredExpenses)}
            className="px-3.5 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 font-medium text-xs flex items-center gap-1.5 transition-colors"
            title="Download CSV report"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl">
          <span className="text-xs text-slate-400">Total Filtered Spend</span>
          <p className="text-2xl font-black text-rose-400 mt-1">
            {formatCurrency(totalFilteredSpend, currency, currencySymbol)}
          </p>
        </div>
        <div className="p-4 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl">
          <span className="text-xs text-slate-400">Filtered Transactions</span>
          <p className="text-2xl font-black text-white mt-1">{filteredExpenses.length} Records</p>
        </div>
        <div className="p-4 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl">
          <span className="text-xs text-slate-400">Average Transaction</span>
          <p className="text-2xl font-black text-emerald-400 mt-1">
            {formatCurrency(avgSpend, currency, currencySymbol)}
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl space-y-3">
        {/* Search and Member Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by title, member, notes, or merchant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl glass-input text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-xs text-slate-400 shrink-0 mr-1">Member:</span>
            <button
              onClick={() => setSelectedMember("ALL")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedMember === "ALL"
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              All Members
            </button>
            {family.members.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMember(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 ${
                  selectedMember === m.id
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                <img src={m.avatar} alt={m.name} className="w-4 h-4 rounded-full object-cover" />
                <span>{m.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-white/10">
          <span className="text-xs text-slate-400 shrink-0 mr-1">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expenses Table/Cards */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-3">
        {filteredExpenses.length === 0 ? (
          <div className="py-14 text-center text-slate-400 text-sm">
            <Receipt className="w-12 h-12 mx-auto mb-3 text-slate-600" />
            No expenses matched your active filters.
          </div>
        ) : (
          filteredExpenses.map((expense) => {
            const badge = getCategoryBadgeColor(expense.category);
            return (
              <div
                key={expense.id}
                className="p-4 rounded-2xl bg-white/[0.02] hover:bg-white/5 border border-white/5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                {/* Left info */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <img
                    src={expense.userAvatar}
                    alt={expense.userName}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-white/10 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-white truncate">{expense.title}</h4>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {expense.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-400 flex-wrap">
                      <span className="font-semibold text-slate-300">{expense.userName}</span>
                      <span>•</span>
                      <span>{formatDate(expense.date)}</span>
                      <span>•</span>
                      <span>{expense.paymentMethod}</span>
                      {expense.notes && <span className="text-slate-500 italic">({expense.notes})</span>}
                    </div>
                  </div>
                </div>

                {/* Right amount and actions */}
                <div className="flex items-center justify-between sm:justify-end gap-4 self-end sm:self-auto shrink-0">
                  <div className="text-right">
                    <span className="text-base font-extrabold text-rose-400">
                      -{formatCurrency(expense.amount, currency, currencySymbol)}
                    </span>
                    {expense.isSplit && expense.splitDetails && (
                      <p className="text-[10px] text-purple-300">
                        Split with {expense.splitDetails.length} members
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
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
