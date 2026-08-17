"use client";

import React, { useState, useEffect } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import {
  TrendingUp,
  Plus,
  PieChart as PieIcon,
  Calculator,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Coins,
  Landmark,
  Layers,
} from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { motion } from "framer-motion";
import { InvestmentAsset } from "@/lib/types";

export function InvestmentsView() {
  const { family, investments, addInvestment, currency, currencySymbol } = useFinFam();
  const [isMounted, setIsMounted] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSipCalcModal, setShowSipCalcModal] = useState(false);

  // SIP Calculator State
  const [sipMonthly, setSipMonthly] = useState<number>(25000);
  const [sipRate, setSipRate] = useState<number>(14);
  const [sipYears, setSipYears] = useState<number>(10);

  // New Asset Form State
  const [name, setName] = useState("");
  const [type, setType] = useState<any>("MUTUAL_FUND");
  const [investedAmount, setInvestedAmount] = useState<number>(50000);
  const [currentValue, setCurrentValue] = useState<number>(62000);
  const [riskLevel, setRiskLevel] = useState<any>("Moderate");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalInvested = investments.reduce((acc, curr) => acc + curr.investedAmount, 0);
  const totalCurrent = investments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalGain = totalCurrent - totalInvested;
  const overallReturnPercent = totalInvested > 0 ? ((totalGain / totalInvested) * 100).toFixed(1) : "0";

  // Chart Data
  const typeColors: Record<string, string> = {
    MUTUAL_FUND: "#10B981", // Emerald
    SIP: "#3B82F6", // Blue
    STOCKS: "#8B5CF6", // Purple
    GOLD: "#F59E0B", // Gold
    FIXED_DEPOSIT: "#06B6D4", // Cyan
    CRYPTO: "#EC4899", // Pink
  };

  const chartData = investments.map((inv) => ({
    name: inv.name,
    value: inv.currentValue,
    color: typeColors[inv.type] || "#64748B",
  }));

  // SIP Calculation
  const calculateSIP = () => {
    const monthlyRate = sipRate / 12 / 100;
    const months = sipYears * 12;
    const invested = sipMonthly * months;
    const maturity = sipMonthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const wealthGain = maturity - invested;
    return { invested: Math.round(invested), maturity: Math.round(maturity), wealthGain: Math.round(wealthGain) };
  };

  const sipResults = calculateSIP();

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || investedAmount <= 0) return;

    const returnsAmount = currentValue - investedAmount;
    const returns = investedAmount > 0 ? (returnsAmount / investedAmount) * 100 : 0;

    addInvestment({
      name,
      type,
      investedAmount,
      currentValue,
      returns,
      returnsAmount,
      allocationPercentage: 15,
      riskLevel,
    });

    setShowAddModal(false);
    setName("");
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Family Investment & Wealth Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track Mutual Funds, SIPs, Bluechip Stocks, SGB Gold, Fixed Deposits & Crypto
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSipCalcModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-blue-500/15 hover:bg-blue-500/25 text-blue-400 border border-blue-500/30 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>SIP Calculator</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Asset</span>
          </button>
        </div>
      </div>

      {/* Overview Metric Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-950/40 border border-blue-500/30 backdrop-blur-xl shadow-xl space-y-1">
          <span className="text-xs font-semibold text-slate-400">Total Portfolio Value</span>
          <p className="text-3xl font-black text-white">
            {formatCurrency(totalCurrent, currency, currencySymbol)}
          </p>
          <p className="text-xs text-slate-400">Invested: {formatCurrency(totalInvested, currency, currencySymbol)}</p>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 border border-emerald-500/30 backdrop-blur-xl shadow-xl space-y-1">
          <span className="text-xs font-semibold text-slate-400">Total Family Gain / Profit</span>
          <p className="text-3xl font-black text-emerald-400">
            +{formatCurrency(totalGain, currency, currencySymbol)}
          </p>
          <div className="flex items-center gap-1 text-xs text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+{overallReturnPercent}% All-Time Gain</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-1">
          <span className="text-xs font-semibold text-slate-400">Active Monthly SIPs</span>
          <p className="text-3xl font-black text-purple-400">
            {formatCurrency(40000, currency, currencySymbol)}/mo
          </p>
          <p className="text-xs text-slate-400">Parag Parikh & Nippon Small Cap</p>
        </div>
      </div>

      {/* Asset Allocation & Holdings Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Allocation Donut Chart */}
        <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Portfolio Allocation</h3>
            <p className="text-xs text-slate-400 mt-0.5">Asset class diversification</p>
          </div>

          <div className="h-48 relative my-2">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      borderColor: "rgba(255, 255, 255, 0.15)",
                      borderRadius: "14px",
                      fontSize: "11px",
                    }}
                    formatter={(val: any) => [formatCurrency(Number(val), currency, currencySymbol), "Holding"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Holdings</span>
              <span className="text-xs font-bold text-white">{investments.length} Assets</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            {investments.slice(0, 4).map((inv) => (
              <div key={inv.id} className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: typeColors[inv.type] || "#64748B" }}
                />
                <div className="truncate">
                  <p className="text-[11px] font-medium text-slate-300 truncate">{inv.name}</p>
                  <p className="text-[10px] text-emerald-400 font-bold font-mono">
                    +{inv.returns.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detailed Holdings List */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white tracking-tight">Active Family Holdings</h3>
            <span className="text-xs text-slate-400">{investments.length} Assets Tracked</span>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {investments.map((asset) => (
              <div
                key={asset.id}
                className="p-4 rounded-2xl bg-white/[0.02] hover:bg-white/5 border border-white/5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-emerald-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{asset.name}</h4>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
                      <span className="px-2 py-0.5 rounded-full bg-white/10 text-slate-300 text-[10px]">
                        {asset.type}
                      </span>
                      <span>Risk: {asset.riskLevel}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <div className="text-left sm:text-right">
                    <span className="text-xs text-slate-400 block">Current Value</span>
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(asset.currentValue, currency, currencySymbol)}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Return</span>
                    <span className="text-sm font-bold text-emerald-400">
                      +{asset.returns.toFixed(1)}% (+{formatCurrency(asset.returnsAmount, currency, currencySymbol)})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SIP Calculator Modal */}
      <Modal
        isOpen={showSipCalcModal}
        onClose={() => setShowSipCalcModal(false)}
        title="Interactive SIP Wealth Calculator"
        subtitle="Simulate compounding growth for long-term family wealth goals"
        maxWidth="lg"
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Monthly SIP Investment</span>
                <span className="text-emerald-400 font-bold">
                  {formatCurrency(sipMonthly, currency, currencySymbol)}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={150000}
                step={1000}
                value={sipMonthly}
                onChange={(e) => setSipMonthly(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Expected Annual Return Rate (CAGR)</span>
                <span className="text-blue-400 font-bold">{sipRate}% p.a.</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={0.5}
                value={sipRate}
                onChange={(e) => setSipRate(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Time Period</span>
                <span className="text-purple-400 font-bold">{sipYears} Years</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={sipYears}
                onChange={(e) => setSipYears(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>
          </div>

          {/* Results Display */}
          <div className="p-5 rounded-3xl bg-slate-950/80 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Total Invested</span>
              <span className="text-base font-bold text-slate-200">
                {formatCurrency(sipResults.invested, currency, currencySymbol)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Wealth Gained</span>
              <span className="text-base font-bold text-emerald-400">
                +{formatCurrency(sipResults.wealthGain, currency, currencySymbol)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Estimated Maturity</span>
              <span className="text-xl font-black text-white font-mono">
                {formatCurrency(sipResults.maturity, currency, currencySymbol)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <button
              onClick={() => setShowSipCalcModal(false)}
              className="px-6 py-2 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>

      {/* Add New Asset Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Investment Asset"
        subtitle="Track mutual funds, equity stocks, fixed deposits, gold or crypto"
      >
        <form onSubmit={handleAddAsset} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Asset Name</label>
            <input
              type="text"
              required
              placeholder="e.g. HDFC Defence Fund / Gold SGB"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Asset Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
              >
                <option value="MUTUAL_FUND" className="bg-slate-900 text-white">Mutual Fund</option>
                <option value="SIP" className="bg-slate-900 text-white">Monthly SIP</option>
                <option value="STOCKS" className="bg-slate-900 text-white">Equity Stocks</option>
                <option value="GOLD" className="bg-slate-900 text-white">Gold / Sovereign Bonds</option>
                <option value="FIXED_DEPOSIT" className="bg-slate-900 text-white">Fixed Deposit</option>
                <option value="CRYPTO" className="bg-slate-900 text-white">Crypto / Web3</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Risk Profile</label>
              <select
                value={riskLevel}
                onChange={(e) => setRiskLevel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
              >
                <option value="Low" className="bg-slate-900 text-white">Low Risk (Debt/FD/Gold)</option>
                <option value="Moderate" className="bg-slate-900 text-white">Moderate (Large Cap)</option>
                <option value="High" className="bg-slate-900 text-white">High (Small Cap/Crypto)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Invested Amount ({currencySymbol})
              </label>
              <input
                type="number"
                required
                value={investedAmount}
                onChange={(e) => setInvestedAmount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Current Valuation ({currencySymbol})
              </label>
              <input
                type="number"
                required
                value={currentValue}
                onChange={(e) => setCurrentValue(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-sm text-white font-bold focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Save Investment Asset</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
