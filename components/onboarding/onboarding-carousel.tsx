"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFinFam } from "@/lib/store";
import {
  Wallet,
  Sparkles,
  Target,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  CreditCard,
} from "lucide-react";

export function OnboardingCarousel() {
  const { setCurrentScreen } = useFinFam();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Shared Family Wealth & Real-time Wallets",
      subtitle: "One unified pool for household expenses, with individual smart sub-wallets, allowances, and automatic bill splitting for every family member.",
      icon: Wallet,
      color: "from-emerald-500 to-teal-600",
      accentGlow: "shadow-emerald-500/20",
      graphic: (
        <div className="relative w-full h-48 rounded-3xl bg-slate-900/80 border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">
                ₹
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Family Total Pool</p>
                <p className="text-[10px] text-slate-400">4 Active Members</p>
              </div>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
              Synced
            </span>
          </div>

          <div className="my-auto text-center">
            <span className="text-3xl font-black text-white">₹2,19,650</span>
            <p className="text-[11px] text-emerald-400 font-medium mt-0.5">+18.4% monthly savings growth</p>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10">
            {["Dad", "Mom", "Ananya", "Rohan"].map((name, i) => (
              <div key={name} className="text-center bg-white/5 rounded-xl py-1">
                <p className="text-[10px] font-semibold text-slate-300">{name}</p>
                <p className="text-[9px] text-emerald-400 font-mono">
                  {i === 0 ? "₹1.2L" : i === 1 ? "₹84K" : i === 2 ? "₹4.8K" : "₹2.1K"}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "FinBot: Your 24/7 AI Family Financial Coach",
      subtitle: "Instant receipt OCR scanning, voice logging, automated budget health diagnostics, and smart answers to questions like 'Can we save ₹20,000 in 3 months?'.",
      icon: Sparkles,
      color: "from-purple-500 to-indigo-600",
      accentGlow: "shadow-purple-500/20",
      graphic: (
        <div className="relative w-full h-48 rounded-3xl bg-slate-900/80 border border-purple-500/30 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center gap-2 pb-2 border-b border-white/10">
            <div className="p-1.5 rounded-xl bg-purple-500/20 text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-white">FinFam AI Intelligence</span>
            <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium">
              Health: 88/100
            </span>
          </div>

          <div className="space-y-2 my-auto">
            <div className="bg-white/5 rounded-2xl p-2.5 text-left border border-white/5">
              <p className="text-[11px] text-slate-300">
                💬 <span className="font-semibold text-white">"Can we save ₹20,000 in 3 months?"</span>
              </p>
            </div>
            <div className="bg-purple-500/15 rounded-2xl p-2.5 text-left border border-purple-500/30">
              <p className="text-[11px] text-purple-200">
                🤖 <strong>Yes!</strong> Save ₹6,667/mo by reducing dining outflow by 12% & batching groceries.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Child Financial Literacy & Goal Rings",
      subtitle: "Empower kids with safe digital allowances, parent approval workflows for special requests, and visual progress rings for dream vacations and college funds.",
      icon: Target,
      color: "from-blue-500 to-cyan-600",
      accentGlow: "shadow-blue-500/20",
      graphic: (
        <div className="relative w-full h-48 rounded-3xl bg-slate-900/80 border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">Family Goals & Allowances</span>
            <span className="text-[10px] text-cyan-400 font-medium">4 Active Goals</span>
          </div>

          <div className="flex items-center justify-around my-auto">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full border-4 border-emerald-500 flex items-center justify-center font-bold text-xs text-emerald-400 mx-auto mb-1 shadow-lg shadow-emerald-500/20">
                82%
              </div>
              <p className="text-[10px] font-semibold text-slate-300">Emergency</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full border-4 border-cyan-400 flex items-center justify-center font-bold text-xs text-cyan-400 mx-auto mb-1 shadow-lg shadow-cyan-500/20">
                64%
              </div>
              <p className="text-[10px] font-semibold text-slate-300">Bali Trip</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full border-4 border-purple-500 flex items-center justify-center font-bold text-xs text-purple-400 mx-auto mb-1 shadow-lg shadow-purple-500/20">
                45%
              </div>
              <p className="text-[10px] font-semibold text-slate-300">College Fund</p>
            </div>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-2.5 py-1 flex items-center justify-between text-[10px]">
            <span className="text-emerald-300 font-medium">Child Allowance: Auto-Debit On</span>
            <span className="text-white font-bold">₹3,500/mo</span>
          </div>
        </div>
      ),
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      setCurrentScreen("auth");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#090D16] flex flex-col items-center justify-center p-6 finfam-ambient-bg">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Top Progress Indicators */}
        <div className="flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentSlide ? "w-8 bg-emerald-400" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>

        {/* Carousel Content with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Graphic Illustration */}
            <div className="pt-2">{slides[currentSlide].graphic}</div>

            {/* Slide Text */}
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {slides[currentSlide].title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed px-2">
                {slides[currentSlide].subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Actions */}
        <div className="pt-4 space-y-3">
          <button
            onClick={handleNext}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>{currentSlide === slides.length - 1 ? "Create Family & Sign In" : "Continue"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              localStorage.setItem("finfam_has_onboarded", "true");
              setCurrentScreen("dashboard");
            }}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            Skip to Live Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
