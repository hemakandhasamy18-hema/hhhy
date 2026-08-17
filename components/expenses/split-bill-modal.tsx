"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { Modal } from "@/components/ui/modal";
import { formatCurrency } from "@/lib/utils";
import { Split, Users, Check, Plus } from "lucide-react";

interface SplitBillModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SplitBillModal({ isOpen, onClose }: SplitBillModalProps) {
  const { family, activeUser, addExpense, currency, currencySymbol } = useFinFam();
  const [title, setTitle] = useState("Weekend Family Dinner & Treats");
  const [totalAmount, setTotalAmount] = useState<number>(3600);
  const [payerId, setPayerId] = useState<string>(activeUser.id);
  const [splitMode, setSplitMode] = useState<"EQUAL" | "CUSTOM">("EQUAL");
  const [selectedMembers, setSelectedMembers] = useState<string[]>(family.members.map((m) => m.id));

  const toggleMember = (id: string) => {
    if (selectedMembers.includes(id)) {
      if (selectedMembers.length > 1) {
        setSelectedMembers(selectedMembers.filter((m) => m !== id));
      }
    } else {
      setSelectedMembers([...selectedMembers, id]);
    }
  };

  const perPersonAmount = Math.round(totalAmount / (selectedMembers.length || 1));

  const handleSaveSplit = (e: React.FormEvent) => {
    e.preventDefault();
    const splitDetails = selectedMembers.map((mId) => {
      const member = family.members.find((m) => m.id === mId)!;
      return {
        userId: mId,
        userName: member.name,
        amount: perPersonAmount,
        percentage: Math.round(100 / selectedMembers.length),
        paid: mId === payerId,
      };
    });

    addExpense({
      title,
      amount: totalAmount,
      category: "FOOD",
      date: new Date().toISOString(),
      userId: payerId,
      paymentMethod: "UPI",
      isSplit: true,
      splitDetails,
      notes: `Split among ${selectedMembers.length} members (${currencySymbol}${perPersonAmount} each)`,
      tags: ["Split Bill", "Shared"],
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Split Family Outflow"
      subtitle="Evenly or proportionally divide shared costs across family members"
      maxWidth="lg"
    >
      <form onSubmit={handleSaveSplit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Expense Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Total Outflow ({currencySymbol})
            </label>
            <input
              type="number"
              required
              value={totalAmount}
              onChange={(e) => setTotalAmount(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Paid Upfront By</label>
            <select
              value={payerId}
              onChange={(e) => setPayerId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            >
              {family.members.map((m) => (
                <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                  {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Member Selectors */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Participating Members ({selectedMembers.length} selected)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {family.members.map((m) => {
              const isSelected = selectedMembers.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMember(m.id)}
                  className={`p-2.5 rounded-2xl border transition-all text-left flex items-center justify-between ${
                    isSelected
                      ? "bg-purple-500/20 border-purple-500/50 text-white shadow-md shadow-purple-500/10"
                      : "bg-white/5 border-white/10 text-slate-400 opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img src={m.avatar} alt={m.name} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-semibold">{m.name.split(" ")[0]}</p>
                      <p className="text-[10px] text-purple-300">
                        {isSelected ? formatCurrency(perPersonAmount, currency, currencySymbol) : "Excluded"}
                      </p>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-purple-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
          <span className="text-slate-300">Share Per Person</span>
          <span className="text-base font-black text-emerald-400 font-mono">
            {formatCurrency(perPersonAmount, currency, currencySymbol)}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-purple-500/25 flex items-center gap-1.5"
          >
            <Split className="w-4 h-4" />
            <span>Apply Split to Ledger</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
