"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { ChevronDown, ShieldCheck, UserCheck, Baby, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "@/lib/utils";

export function MemberSwitcher() {
  const { family, activeUser, setActiveUser, currency, currencySymbol } = useFinFam();
  const [isOpen, setIsOpen] = useState(false);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "ADMIN":
        return <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />;
      case "PARENT":
        return <UserCheck className="w-3.5 h-3.5 text-blue-400" />;
      case "CHILD":
        return <Baby className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return null;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "ADMIN":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "PARENT":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
      case "CHILD":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      default:
        return "bg-slate-500/15 text-slate-400 border-slate-500/30";
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left"
      >
        <div className="relative">
          <img
            src={activeUser.avatar}
            alt={activeUser.name}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500/50"
          />
          <div className="absolute -bottom-1 -right-1 bg-slate-900 rounded-full p-0.5 border border-white/10">
            {getRoleIcon(activeUser.role)}
          </div>
        </div>

        <div className="hidden sm:block">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-white truncate max-w-[100px]">{activeUser.name.split(" ")[0]}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${getRoleBadge(activeUser.role)}`}>
              {activeUser.role}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            {formatCurrency(activeUser.walletBalance, currency, currencySymbol)}
          </p>
        </div>

        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-72 rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl backdrop-blur-2xl p-2.5 z-50"
            >
              <div className="px-3 py-2 border-b border-white/10 mb-1.5">
                <p className="text-xs font-medium text-slate-400">Switch Family Member Profile</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Test Admin, Parent or Child experience</p>
              </div>

              <div className="space-y-1">
                {family.members.map((member) => {
                  const isSelected = member.id === activeUser.id;
                  return (
                    <button
                      key={member.id}
                      onClick={() => {
                        setActiveUser(member);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-2xl transition-all ${
                        isSelected
                          ? "bg-emerald-500/15 border border-emerald-500/30"
                          : "hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-9 h-9 rounded-full object-cover ring-1 ring-white/20"
                        />
                        <div className="text-left">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-white">{member.name}</span>
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${getRoleBadge(
                                member.role
                              )}`}
                            >
                              {member.role}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">
                            Wallet: {formatCurrency(member.walletBalance, currency, currencySymbol)}
                          </span>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
