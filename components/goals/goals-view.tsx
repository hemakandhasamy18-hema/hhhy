"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Modal } from "@/components/ui/modal";
import {
  Target,
  Plus,
  Palmtree,
  ShieldCheck,
  GraduationCap,
  Car,
  Home,
  Sparkles,
  Calendar,
  Clock,
  ArrowUpRight,
  Gift,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { SavingsGoal } from "@/lib/types";

export function GoalsView() {
  const { family, activeUser, goals, addGoal, contributeToGoal, currency, currencySymbol } = useFinFam();

  const [showAddGoalModal, setShowAddGoalModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [depositAmount, setDepositAmount] = useState<number>(5000);

  // New goal form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [targetAmount, setTargetAmount] = useState<number>(200000);
  const [currentAmount, setCurrentAmount] = useState<number>(25000);
  const [targetDate, setTargetDate] = useState("2026-12-31");
  const [category, setCategory] = useState<any>("Vacation");

  const getGoalIcon = (category: string) => {
    switch (category) {
      case "Emergency":
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case "Vacation":
        return <Palmtree className="w-5 h-5 text-cyan-400" />;
      case "Education":
        return <GraduationCap className="w-5 h-5 text-purple-400" />;
      case "Car":
        return <Car className="w-5 h-5 text-amber-400" />;
      case "House":
        return <Home className="w-5 h-5 text-indigo-400" />;
      default:
        return <Target className="w-5 h-5 text-emerald-400" />;
    }
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGoal || depositAmount <= 0) return;
    contributeToGoal(selectedGoal.id, depositAmount);
    setShowDepositModal(false);
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || targetAmount <= 0) return;

    addGoal({
      title,
      description,
      targetAmount,
      currentAmount,
      targetDate,
      status: "IN_PROGRESS",
      category,
      iconName: "Target",
      color: "#10B981",
    });

    setShowAddGoalModal(false);
    setTitle("");
    setDescription("");
  };

  const totalSaved = goals.reduce((a, b) => a + b.currentAmount, 0);
  const totalTarget = goals.reduce((a, b) => a + b.targetAmount, 0);
  const totalPercent = Math.min(100, Math.round((totalSaved / (totalTarget || 1)) * 100));

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Family Savings Goals</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Collaborative family wealth targets with animated progress rings & milestone rewards
          </p>
        </div>

        <button
          onClick={() => setShowAddGoalModal(true)}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Create New Goal</span>
        </button>
      </div>

      {/* Aggregate Goals Meter */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border border-emerald-500/30 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <ProgressRing progress={totalPercent} size={90} strokeWidth={8} color="#10B981">
            <span className="text-lg font-black text-white">{totalPercent}%</span>
          </ProgressRing>

          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Total Family Milestones
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {formatCurrency(totalSaved, currency, currencySymbol)}{" "}
              <span className="text-xs font-normal text-slate-400">
                / {formatCurrency(totalTarget, currency, currencySymbol)}
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">{goals.length} active family savings funds</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-[10px] text-slate-400 block">Next Milestone</span>
            <span className="text-xs font-bold text-emerald-400">Emergency 100%</span>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-[10px] text-slate-400 block">Avg Growth</span>
            <span className="text-xs font-bold text-blue-400">+₹45,000/mo</span>
          </div>
        </div>
      </div>

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

          return (
            <motion.div
              key={goal.id}
              whileHover={{ y: -3 }}
              className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-5 group hover:border-emerald-500/30 transition-all"
            >
              {/* Top Row: Icon + Title + Status */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                    {getGoalIcon(goal.category)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {goal.title}
                    </h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-medium">
                      {goal.category}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                    goal.status === "COMPLETED"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  }`}
                >
                  {percent}% Funded
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed">{goal.description}</p>

              {/* Progress Ring and Metrics */}
              <div className="flex items-center gap-5 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <ProgressRing
                  progress={percent}
                  size={76}
                  strokeWidth={7}
                  color={goal.color || "#10B981"}
                  gradientId={`ring_${goal.id}`}
                >
                  <span className="text-xs font-black text-white">{percent}%</span>
                </ProgressRing>

                <div className="flex-1 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-400">Saved:</span>
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(goal.currentAmount, currency, currencySymbol)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-400">Target:</span>
                    <span className="text-xs font-semibold text-slate-300">
                      {formatCurrency(goal.targetAmount, currency, currencySymbol)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-1 border-t border-white/10">
                    <span className="text-[11px] text-emerald-400 font-medium">Remaining:</span>
                    <span className="text-[11px] font-bold text-emerald-400">
                      {formatCurrency(remaining, currency, currencySymbol)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions & Deadline */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>Target: {formatDate(goal.targetDate)}</span>
                </div>

                <button
                  onClick={() => {
                    setSelectedGoal(goal);
                    setShowDepositModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 hover:text-white border border-emerald-500/30 text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Deposit Funds</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Deposit Modal */}
      <Modal
        isOpen={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        title={`Deposit into ${selectedGoal?.title}`}
        subtitle="Add funds from your personal wallet to accelerate this family goal"
      >
        <form onSubmit={handleDepositSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Deposit Amount ({currencySymbol})
            </label>
            <input
              type="number"
              required
              min={100}
              value={depositAmount}
              onChange={(e) => setDepositAmount(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Your wallet balance: {formatCurrency(activeUser.walletBalance, currency, currencySymbol)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[1000, 2500, 5000, 10000].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setDepositAmount(amt)}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300"
              >
                +{formatCurrency(amt, currency, currencySymbol)}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowDepositModal(false)}
              className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5"
            >
              <Gift className="w-4 h-4" />
              <span>Confirm Deposit & Celebrate 🎉</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* Add New Goal Modal */}
      <Modal
        isOpen={showAddGoalModal}
        onClose={() => setShowAddGoalModal(false)}
        title="Create New Family Goal"
        subtitle="Set a collaborative target for vacations, education, home, or emergencies"
      >
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Goal Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Bali Summer Villa Vacation"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Amount ({currencySymbol})
              </label>
              <input
                type="number"
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Initial Deposit ({currencySymbol})
              </label>
              <input
                type="number"
                value={currentAmount}
                onChange={(e) => setCurrentAmount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
              >
                <option value="Emergency" className="bg-slate-900 text-white">Emergency Fund</option>
                <option value="Vacation" className="bg-slate-900 text-white">Family Vacation</option>
                <option value="Education" className="bg-slate-900 text-white">Child Education</option>
                <option value="Car" className="bg-slate-900 text-white">Automobile / EV</option>
                <option value="House" className="bg-slate-900 text-white">Dream House</option>
                <option value="Gadget" className="bg-slate-900 text-white">Tech / Gadgets</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Target Deadline</label>
              <input
                type="date"
                required
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-4 py-2 rounded-2xl glass-input text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Goal Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Flight tickets, resort stay and excursions"
              className="w-full px-4 py-2 rounded-2xl glass-input text-xs text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddGoalModal(false)}
              className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create Goal</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
