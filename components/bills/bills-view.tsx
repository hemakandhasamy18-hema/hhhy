"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  AlertCircle,
  Zap,
  CreditCard,
  Tv,
  Flame,
  Home,
  Shield,
  Clock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Bill } from "@/lib/types";

export function BillsView() {
  const { family, bills, payBill, toggleBillAutoPay, addBill, currency, currencySymbol } = useFinFam();

  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [payingBill, setPayingBill] = useState<Bill | null>(null);
  const [paymentStep, setPaymentStep] = useState<"review" | "processing" | "success">("review");
  const [showAddBillModal, setShowAddBillModal] = useState(false);

  // New bill state
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<number>(3500);
  const [category, setCategory] = useState("Utilities");
  const [dueDate, setDueDate] = useState("2026-08-30");
  const [provider, setProvider] = useState("");
  const [autoPay, setAutoPay] = useState(true);

  const getBillIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "electricity":
        return <Zap className="w-5 h-5 text-amber-400" />;
      case "credit card":
        return <CreditCard className="w-5 h-5 text-blue-400" />;
      case "entertainment":
        return <Tv className="w-5 h-5 text-purple-400" />;
      case "gas":
        return <Flame className="w-5 h-5 text-orange-400" />;
      case "housing":
        return <Home className="w-5 h-5 text-emerald-400" />;
      default:
        return <CalendarDays className="w-5 h-5 text-cyan-400" />;
    }
  };

  const filteredBills = bills.filter((b) => {
    if (filterStatus === "ALL") return true;
    return b.status === filterStatus;
  });

  const pendingBills = bills.filter((b) => b.status === "PENDING");
  const totalPendingAmount = pendingBills.reduce((acc, curr) => acc + curr.amount, 0);

  const handleStartPay = (bill: Bill) => {
    setPayingBill(bill);
    setPaymentStep("review");
  };

  const handleConfirmRazorpay = () => {
    if (!payingBill) return;
    setPaymentStep("processing");
    setTimeout(() => {
      payBill(payingBill.id);
      setPaymentStep("success");
    }, 1200);
  };

  const handleCreateBill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || amount <= 0) return;

    addBill({
      title,
      amount,
      category,
      dueDate,
      status: "PENDING",
      isRecurring: true,
      recurringType: "MONTHLY",
      provider,
      autoPay,
    });

    setShowAddBillModal(false);
    setTitle("");
    setProvider("");
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Family Bills & Recurring Subs
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Zero missed due dates with 1-click Razorpay payment & auto-debit triggers
          </p>
        </div>

        <button
          onClick={() => setShowAddBillModal(true)}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Recurring Bill</span>
        </button>
      </div>

      {/* Due Summary Ribbon */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/40 border border-blue-500/30 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
            Pending Dues this Month
          </span>
          <h3 className="text-3xl font-black text-white mt-1">
            {formatCurrency(totalPendingAmount, currency, currencySymbol)}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {pendingBills.length} upcoming bills scheduled for payment
          </p>
        </div>

        <div className="flex items-center gap-2">
          {["ALL", "PENDING", "PAID"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filterStatus === st
                  ? "bg-blue-500 text-white shadow-md shadow-blue-500/20"
                  : "bg-white/5 border border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {st === "ALL" ? "All Bills" : st === "PENDING" ? "Due Soon" : "Paid"}
            </button>
          ))}
        </div>
      </div>

      {/* Bills Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBills.map((bill) => {
          const isPending = bill.status === "PENDING";
          return (
            <motion.div
              key={bill.id}
              whileHover={{ y: -3 }}
              className={`p-6 rounded-3xl bg-slate-900/70 border backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-4 transition-all ${
                isPending ? "border-white/15 hover:border-blue-500/40" : "border-emerald-500/20 opacity-85"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                    {getBillIcon(bill.category)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white truncate max-w-[160px]">
                      {bill.title}
                    </h4>
                    <p className="text-[11px] text-slate-400">{bill.provider}</p>
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                    isPending
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {isPending ? "Due Soon" : "Paid"}
                </span>
              </div>

              {/* Amount & Due Date */}
              <div className="space-y-1 py-1">
                <span className="text-xs text-slate-400">Bill Amount</span>
                <p className="text-2xl font-black text-white">
                  {formatCurrency(bill.amount, currency, currencySymbol)}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>Due on {formatDate(bill.dueDate)}</span>
                </div>
              </div>

              {/* Auto Pay & Action Button */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={() => toggleBillAutoPay(bill.id)}
                  className={`text-[11px] px-2.5 py-1 rounded-xl border flex items-center gap-1 transition-colors ${
                    bill.autoPay
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-medium"
                      : "bg-white/5 text-slate-400 border-white/10"
                  }`}
                >
                  <span>Auto-Pay: {bill.autoPay ? "ON" : "OFF"}</span>
                </button>

                {isPending ? (
                  <button
                    onClick={() => handleStartPay(bill)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1"
                  >
                    <span>1-Click Pay</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Paid on {bill.paidAt ? formatDate(bill.paidAt) : "Today"}</span>
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Razorpay 1-Click Payment Checkout Modal */}
      <Modal
        isOpen={!!payingBill}
        onClose={() => setPayingBill(null)}
        title="Razorpay Secure 1-Click Payment"
        subtitle="End-to-end encrypted fast settlement via UPI & NetBanking"
        maxWidth="md"
      >
        {payingBill && (
          <div className="space-y-5">
            {paymentStep === "review" && (
              <>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Biller</span>
                    <span className="text-xs font-bold text-white">{payingBill.title}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Provider</span>
                    <span className="text-xs text-slate-300">{payingBill.provider}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Payment Gateway</span>
                    <span className="text-xs font-semibold text-blue-400">Razorpay Direct UPI</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-xs text-slate-300 font-semibold">Total Payable</span>
                    <span className="text-xl font-black text-emerald-400">
                      {formatCurrency(payingBill.amount, currency, currencySymbol)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-blue-400" />
                  <span>Verified Razorpay Merchant ID #RZP_FINFAM_99182</span>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayingBill(null)}
                    className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmRazorpay}
                    className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-xl shadow-emerald-500/30 flex items-center gap-1.5"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Authorize {formatCurrency(payingBill.amount, currency, currencySymbol)}</span>
                  </button>
                </div>
              </>
            )}

            {paymentStep === "processing" && (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-sm font-bold text-white">Communicating with Banking Gateway...</p>
                <p className="text-xs text-slate-400">Securing UPI Token & Generating Payment Ref</p>
              </div>
            )}

            {paymentStep === "success" && (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Payment Successful!</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Receipt #{Math.floor(100000 + Math.random() * 900000)} generated and recorded in
                    family ledger.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPayingBill(null)}
                  className="px-6 py-2 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Add Recurring Bill Modal */}
      <Modal
        isOpen={showAddBillModal}
        onClose={() => setShowAddBillModal(false)}
        title="Add Recurring Family Bill"
        subtitle="Track broadband, electricity, society maintenance, school fees, or insurance"
      >
        <form onSubmit={handleCreateBill} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Bill Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Broadband Fiber 1Gbps"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Amount ({currencySymbol})
              </label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
              >
                <option value="Electricity" className="bg-slate-900 text-white">Electricity</option>
                <option value="Housing" className="bg-slate-900 text-white">Housing / Maintenance</option>
                <option value="Entertainment" className="bg-slate-900 text-white">Streaming / OTT</option>
                <option value="Credit Card" className="bg-slate-900 text-white">Credit Card</option>
                <option value="Insurance" className="bg-slate-900 text-white">Insurance</option>
                <option value="Gas" className="bg-slate-900 text-white">Gas Pipeline</option>
                <option value="Utilities" className="bg-slate-900 text-white">Broadband / Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Due Date</label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-2 rounded-2xl glass-input text-xs text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Biller Provider</label>
              <input
                type="text"
                placeholder="e.g. JioFiber / Tata Power"
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full px-4 py-2 rounded-2xl glass-input text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoPay}
                onChange={(e) => setAutoPay(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 focus:ring-offset-slate-900"
              />
              <span className="text-xs font-semibold text-slate-300">
                Enable 1-Click Auto-Debit Reminder
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddBillModal(false)}
              className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Save Bill</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
