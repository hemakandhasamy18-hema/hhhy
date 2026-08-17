"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { Modal } from "@/components/ui/modal";
import { ExpenseCategory } from "@/lib/types";
import { Plus, Tag, Calendar, CreditCard, User, Split } from "lucide-react";

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any;
}

export function AddExpenseModal({ isOpen, onClose, initialData }: AddExpenseModalProps) {
  const { family, activeUser, addExpense, currencySymbol } = useFinFam();

  const [title, setTitle] = useState(initialData?.title || "");
  const [amount, setAmount] = useState(initialData?.amount || "");
  const [category, setCategory] = useState<ExpenseCategory>(initialData?.category || "FOOD");
  const [userId, setUserId] = useState(initialData?.userId || activeUser.id);
  const [paymentMethod, setPaymentMethod] = useState<any>(initialData?.paymentMethod || "UPI");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState(initialData?.notes || "");
  const [isSplit, setIsSplit] = useState(false);
  const [tags, setTags] = useState<string[]>(["Family"]);

  const categories: ExpenseCategory[] = [
    "FOOD",
    "TRANSPORT",
    "SHOPPING",
    "EDUCATION",
    "MEDICAL",
    "ENTERTAINMENT",
    "UTILITIES",
    "HOUSING",
    "INVESTMENTS",
    "OTHER",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const parsedAmount = parseFloat(amount.toString());

    let splitDetails = undefined;
    if (isSplit) {
      const perMember = parsedAmount / family.members.length;
      splitDetails = family.members.map((m) => ({
        userId: m.id,
        userName: m.name,
        amount: Math.round(perMember),
        percentage: Math.round(100 / family.members.length),
        paid: m.id === userId,
      }));
    }

    addExpense({
      title,
      amount: parsedAmount,
      category,
      date: new Date(date).toISOString(),
      userId,
      paymentMethod,
      notes,
      tags,
      isSplit,
      splitDetails,
      receiptUrl: initialData?.receiptUrl,
      isVoiceLogged: initialData?.isVoiceLogged || false,
    });

    onClose();
    // Reset form
    setTitle("");
    setAmount("");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log Family Expense" subtitle="Record a shared or individual outflow">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title & Amount */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Expense Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Organic Groceries @ D-Mart"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Amount ({currencySymbol})
            </label>
            <input
              type="number"
              required
              step="any"
              placeholder="1450"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
            />
          </div>
        </div>

        {/* Category Picker */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category</label>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold border transition-all ${
                  category === cat
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Spent By Member & Payment Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Spent By Member</label>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            >
              {family.members.map((m) => (
                <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                  {m.name} ({m.role})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as any)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            >
              <option value="UPI" className="bg-slate-900 text-white">UPI / Instant QR</option>
              <option value="Credit Card" className="bg-slate-900 text-white">Credit Card</option>
              <option value="Debit Card" className="bg-slate-900 text-white">Debit Card</option>
              <option value="Cash" className="bg-slate-900 text-white">Cash</option>
              <option value="Net Banking" className="bg-slate-900 text-white">Net Banking</option>
            </select>
          </div>
        </div>

        {/* Date & Split Checkbox */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 rounded-2xl glass-input text-xs text-white focus:outline-none"
            />
          </div>

          <div className="pt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isSplit}
                onChange={(e) => setIsSplit(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 focus:ring-offset-slate-900"
              />
              <span className="text-xs font-semibold text-slate-300">
                Split equally among family ({family.members.length} members)
              </span>
            </label>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Notes / Tags</label>
          <input
            type="text"
            placeholder="e.g. Weekend dinner, Weekly pantry supplies"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
          />
        </div>

        {/* Submit */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-lg shadow-emerald-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Save Expense</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
