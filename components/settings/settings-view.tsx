"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  Settings,
  User,
  Users,
  Key,
  Shield,
  RotateCcw,
  Check,
  Globe,
  DollarSign,
  Lock,
  Sparkles,
} from "lucide-react";
import confetti from "canvas-confetti";

export function SettingsView() {
  const {
    family,
    setFamily,
    activeUser,
    openAIKey,
    setOpenAIKey,
    currency,
    currencySymbol,
    setCurrency,
    resetDemoData,
  } = useFinFam();

  const [vaultName, setVaultName] = useState(family.name);
  const [totalBudget, setTotalBudget] = useState(family.totalBudget);
  const [apiKeyInput, setApiKeyInput] = useState(openAIKey);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const currencies = [
    { code: "INR", symbol: "₹", name: "Indian Rupee (INR)" },
    { code: "USD", symbol: "$", name: "US Dollar (USD)" },
    { code: "EUR", symbol: "€", name: "Euro (EUR)" },
    { code: "GBP", symbol: "£", name: "British Pound (GBP)" },
    { code: "AED", symbol: "د.إ", name: "UAE Dirham (AED)" },
    { code: "SGD", symbol: "S$", name: "Singapore Dollar (SGD)" },
  ];

  const handleSaveFamily = (e: React.FormEvent) => {
    e.preventDefault();
    setFamily({
      ...family,
      name: vaultName,
      totalBudget,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenAIKey(apiKeyInput);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl">
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Profile & Family Vault Settings
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage member permissions, currency formatting, 2FA security and OpenAI API keys
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Settings saved successfully!</span>
        </div>
      )}

      {/* Profile Overview Card */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-bold text-white">Active Member Profile</h3>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
          <img
            src={activeUser.avatar}
            alt={activeUser.name}
            className="w-16 h-16 rounded-3xl object-cover ring-4 ring-emerald-500/40"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-bold text-white">{activeUser.name}</h4>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                {activeUser.role}
              </span>
            </div>
            <p className="text-xs text-slate-400">{activeUser.email}</p>
            <p className="text-xs text-slate-400">
              Wallet Balance:{" "}
              <span className="font-bold text-emerald-400">
                {formatCurrency(activeUser.walletBalance, currency, currencySymbol)}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Family Settings */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-400" />
          <h3 className="text-base font-bold text-white">Family Vault Configuration</h3>
        </div>

        <form onSubmit={handleSaveFamily} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Family Vault Name
              </label>
              <input
                type="text"
                value={vaultName}
                onChange={(e) => setVaultName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs sm:text-sm text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Monthly Target Budget ({currencySymbol})
              </label>
              <input
                type="number"
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs sm:text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Primary Currency Format
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code, c.symbol)}
                  className={`p-2.5 rounded-2xl border text-xs font-semibold text-left transition-all ${
                    currency === c.code
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-md shadow-emerald-500/10"
                      : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                  }`}
                >
                  <span className="font-bold text-white">{c.symbol}</span> {c.code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20"
            >
              Update Family Vault
            </button>
          </div>
        </form>
      </div>

      {/* OpenAI API Key & Security */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* OpenAI Key */}
        <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Custom OpenAI API Key</h3>
          </div>
          <p className="text-xs text-slate-400">
            Optional: Enter your own key for limitless live GPT-4o analysis. Default mode uses FinFam's built-in reasoning engine.
          </p>

          <form onSubmit={handleSaveApiKey} className="space-y-3">
            <input
              type="password"
              placeholder="sk-proj-..."
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl glass-input text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-semibold"
            >
              Save OpenAI Key
            </button>
          </form>
        </div>

        {/* Security & 2FA */}
        <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Security & Encryption</h3>
          </div>
          <p className="text-xs text-slate-400">
            Hardware biometric login, two-factor OTP authentication & AES-256 vault encryption.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-xs font-semibold text-slate-300">Two-Factor Authentication</span>
              <button
                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                className={`text-xs px-3 py-1 rounded-xl font-bold ${
                  twoFactorEnabled ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-slate-400"
                }`}
              >
                {twoFactorEnabled ? "ENABLED" : "DISABLED"}
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-xs font-semibold text-slate-300">Reset Demo State</span>
              <button
                onClick={resetDemoData}
                className="text-xs px-3 py-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 font-bold border border-rose-500/30 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Demo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
