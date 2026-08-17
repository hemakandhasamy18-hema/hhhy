"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import {
  Users,
  QrCode,
  Share2,
  Copy,
  Check,
  Plus,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Baby,
} from "lucide-react";
import confetti from "canvas-confetti";

export function FamilySetupWizard() {
  const { family, setFamily, setCurrentScreen, currencySymbol } = useFinFam();
  const [familyName, setFamilyName] = useState(family.name);
  const [monthlyBudget, setMonthlyBudget] = useState(family.totalBudget);
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"PARENT" | "CHILD">("PARENT");

  const handleComplete = () => {
    setFamily({
      ...family,
      name: familyName,
      totalBudget: monthlyBudget,
    });
    localStorage.setItem("finfam_has_onboarded", "true");

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    setCurrentScreen("dashboard");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://finfam.ai/join/sharma-vault-7890");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#090D16] flex flex-col items-center justify-center p-6 finfam-ambient-bg overflow-y-auto">
      <div className="max-w-xl w-full my-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-3 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Users className="w-8 h-8 stroke-[2.5]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Configure Family Vault
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Customize household budget & invite your family members
          </p>
        </div>

        {/* Configuration Card */}
        <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6">
          {/* Family Name & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Family Vault Name
              </label>
              <input
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="e.g. The Sharma Family"
                className="w-full px-4 py-3 rounded-2xl glass-input text-sm text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Monthly Target Budget ({currencySymbol})
              </label>
              <input
                type="number"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                placeholder="160000"
                className="w-full px-4 py-3 rounded-2xl glass-input text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Current Active Family Members Preview */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Family Members & Roles (4 Ready)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {family.members.map((member) => (
                <div
                  key={member.id}
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center space-y-1.5"
                >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-10 h-10 rounded-full mx-auto object-cover ring-2 ring-emerald-500/40"
                  />
                  <p className="text-xs font-semibold text-white truncate">{member.name.split(" ")[0]}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-medium">
                    {member.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* QR Code & Shareable Invite Link */}
          <div className="pt-2 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Instant QR & Invite Link</span>
              <span className="text-[11px] text-emerald-400">Scan from mobile camera</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              {/* Simulated QR Code */}
              <div className="w-24 h-24 bg-white rounded-2xl p-2 flex items-center justify-center shrink-0 shadow-lg">
                <QrCode className="w-full h-full text-slate-950" />
              </div>

              <div className="flex-1 space-y-2 w-full">
                <p className="text-xs text-slate-300">
                  Share this secure passkey link with spouse or kids:
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value="https://finfam.ai/join/sharma-vault-7890"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-xs text-slate-300 font-mono focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 text-xs font-semibold shrink-0 transition-colors flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Launch Dashboard Button */}
          <button
            type="button"
            onClick={handleComplete}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            <span>Launch Family Wealth Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
