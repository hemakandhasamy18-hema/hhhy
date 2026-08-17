"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import {
  Wallet,
  Send,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
  Baby,
  UserCheck,
  CheckCircle2,
  Sliders,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

export function WalletView() {
  const {
    family,
    activeUser,
    transferWalletFunds,
    requestAllowance,
    currency,
    currencySymbol,
  } = useFinFam();

  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRecipientId, setSelectedRecipientId] = useState(family.members[1]?.id || "");
  const [transferAmount, setTransferAmount] = useState<number>(2000);
  const [transferNote, setTransferNote] = useState("Weekly Child Allowance & Books");

  const [requestAmount, setRequestAmount] = useState<number>(650);
  const [requestReason, setRequestReason] = useState("School Robotics Kit & Science Supplies");

  const totalFamilyLiquidity = family.members.reduce((acc, curr) => acc + curr.walletBalance, 0);

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecipientId || transferAmount <= 0) return;
    transferWalletFunds(activeUser.id, selectedRecipientId, transferAmount, transferNote);
    setShowTransferModal(false);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (requestAmount <= 0) return;
    requestAllowance(activeUser.id, requestAmount, requestReason);
    setShowRequestModal(false);
  };

  const isChild = activeUser.role === "CHILD";

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Shared Family Wallet & Allowances
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time digital wallets, child allowances & instant family transfers
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isChild ? (
            <button
              onClick={() => setShowRequestModal(true)}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Request Allowance</span>
            </button>
          ) : (
            <button
              onClick={() => setShowTransferModal(true)}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Send Funds / Allowance</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Family Shared Pool Master Card */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-950/60 border border-emerald-500/30 shadow-2xl backdrop-blur-xl">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {family.name} Master Pool
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                Instant UPI & Bank Synced
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
              {formatCurrency(totalFamilyLiquidity, currency, currencySymbol)}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Combined digital balance available across 4 individual wallets
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] text-slate-400 block">Monthly Inflow</span>
              <span className="text-sm font-bold text-emerald-400">
                +{formatCurrency(240000, currency, currencySymbol)}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] text-slate-400 block">Auto-Allowance</span>
              <span className="text-sm font-bold text-blue-400">
                {formatCurrency(9500, currency, currencySymbol)}/mo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Individual Family Member Wallets */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Individual Member Sub-Wallets
          </h3>
          <span className="text-xs text-slate-400">4 Active Wallets</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {family.members.map((member) => {
            const isUser = member.id === activeUser.id;
            return (
              <motion.div
                key={member.id}
                whileHover={{ y: -3 }}
                className={`p-5 rounded-3xl bg-slate-900/70 border backdrop-blur-xl transition-all relative overflow-hidden ${
                  isUser
                    ? "border-emerald-500/50 shadow-lg shadow-emerald-500/10"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {isUser && (
                  <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-bl-xl">
                    Active
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-white/10"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{member.name}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-semibold">
                      {member.role}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400">Wallet Balance</span>
                  <p className="text-2xl font-black text-white">
                    {formatCurrency(member.walletBalance, currency, currencySymbol)}
                  </p>
                </div>

                {member.role === "CHILD" && (
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Monthly Allowance</span>
                    <span className="text-emerald-400 font-bold">
                      {formatCurrency(member.monthlyAllowance || 3500, currency, currencySymbol)}
                    </span>
                  </div>
                )}

                {/* Quick transfer button to this member */}
                {member.id !== activeUser.id && activeUser.role !== "CHILD" && (
                  <button
                    onClick={() => {
                      setSelectedRecipientId(member.id);
                      setShowTransferModal(true);
                    }}
                    className="w-full mt-4 py-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 border border-white/10 hover:border-emerald-500/30 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3 h-3" />
                    <span>Top-up / Send</span>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Transfer Modal */}
      <Modal
        isOpen={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        title="Instant Family Wallet Transfer"
        subtitle="Transfer funds from your wallet to any family member instantly"
      >
        <form onSubmit={handleTransferSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Select Recipient Member
            </label>
            <select
              value={selectedRecipientId}
              onChange={(e) => setSelectedRecipientId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            >
              {family.members
                .filter((m) => m.id !== activeUser.id)
                .map((m) => (
                  <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                    {m.name} ({m.role}) - Current: {formatCurrency(m.walletBalance, currency, currencySymbol)}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Transfer Amount ({currencySymbol})
            </label>
            <input
              type="number"
              required
              min={1}
              max={activeUser.walletBalance}
              value={transferAmount}
              onChange={(e) => setTransferAmount(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Your available balance: {formatCurrency(activeUser.walletBalance, currency, currencySymbol)}
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Transfer Note / Purpose
            </label>
            <input
              type="text"
              value={transferNote}
              onChange={(e) => setTransferNote(e.target.value)}
              placeholder="e.g. Weekly Allowance, Science Project, Pocket Money"
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowTransferModal(false)}
              className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Confirm Instant Transfer</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* Allowance Request Modal */}
      <Modal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        title="Request Allowance from Parents"
        subtitle="Submit a special fund request with purpose for parent review & approval"
      >
        <form onSubmit={handleRequestSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Requested Amount ({currencySymbol})
            </label>
            <input
              type="number"
              required
              min={10}
              value={requestAmount}
              onChange={(e) => setRequestAmount(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              What is this allowance for?
            </label>
            <textarea
              required
              rows={3}
              value={requestReason}
              onChange={(e) => setRequestReason(e.target.value)}
              placeholder="e.g. Need ₹650 for robotics servo motors for high school science olympiad"
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowRequestModal(false)}
              className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Send Request to Parents</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
