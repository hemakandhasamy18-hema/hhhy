"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { useFinFam } from "@/lib/store";

export function SplashScreen() {
  const { setCurrentScreen } = useFinFam();

  return (
    <div className="fixed inset-0 z-50 bg-[#090D16] flex flex-col items-center justify-center p-6 finfam-ambient-bg">
      {/* Background glowing orbs */}
      <div className="absolute w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -top-20 -left-20 animate-pulse-glow" />
      <div className="absolute w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse-glow" />

      <div className="relative z-10 max-w-md w-full text-center space-y-8">
        {/* Animated Brand Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-blue-600 p-1 shadow-2xl shadow-emerald-500/30"
        >
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/10 animate-pulse" />
            <span className="text-4xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              F
            </span>
          </div>
        </motion.div>

        {/* Title & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-3"
        >
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Fin<span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Fam</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xs mx-auto leading-relaxed">
            The Next-Gen AI Platform for Collaborative Family Wealth & Intelligent Living.
          </p>
        </motion.div>

        {/* Value Props Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
            <Zap className="w-3 h-3 text-emerald-400" />
            AI Coach 2.0
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
            <ShieldCheck className="w-3 h-3 text-blue-400" />
            Shared Wallets
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Voice & OCR
          </span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="space-y-3 pt-4"
        >
          <button
            onClick={() => setCurrentScreen("onboarding")}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => {
              localStorage.setItem("finfam_has_onboarded", "true");
              setCurrentScreen("dashboard");
            }}
            className="w-full py-3.5 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-sm font-semibold transition-all"
          >
            Launch Live Demo (The Sharma Family)
          </button>
        </motion.div>
      </div>
    </div>
  );
}
