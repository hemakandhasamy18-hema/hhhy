"use client";

import React, { useState, useRef, useEffect } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  Sparkles,
  Send,
  Bot,
  User,
  TrendingUp,
  AlertTriangle,
  Award,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  PieChart,
  Lightbulb,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AICoachView() {
  const {
    family,
    activeUser,
    chatMessages,
    sendAIChat,
    healthScore,
    openAIKey,
    currency,
    currencySymbol,
  } = useFinFam();

  const [inputPrompt, setInputPrompt] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Can we save ₹20,000 in 3 months?",
    "Where are we overspending?",
    "Create a budget for our family",
    "Analyze our investment portfolio",
    "Optimize our utility bills",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputPrompt;
    if (!query.trim()) return;

    setInputPrompt("");
    setIsTyping(true);
    await sendAIChat(query);
    setIsTyping(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Health Score Summary */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-purple-500/30 backdrop-blur-xl shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                FinBot — AI Family Wealth Advisor
              </h2>
              <p className="text-xs text-slate-400">
                Powered by OpenAI GPT & live family transaction intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Health Score Pill */}
        <div className="flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/10 shrink-0">
          <div className="text-center px-2">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Family Score</span>
            <div className="text-2xl font-black text-emerald-400">
              {healthScore.score}
              <span className="text-xs font-normal text-slate-400">/100</span>
            </div>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="text-center px-2">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Grade</span>
            <div className="text-2xl font-black text-purple-400">{healthScore.grade}</div>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="text-center px-2">
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Savings Rate</span>
            <div className="text-2xl font-black text-blue-400">{healthScore.savingsRate}%</div>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col h-[580px] overflow-hidden">
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {chatMessages.map((msg) => {
            const isAI = msg.sender === "assistant";
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-start gap-3 ${isAI ? "" : "flex-row-reverse"}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                    isAI
                      ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {isAI ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                {/* Message Bubble */}
                <div className={`max-w-xl space-y-3 ${isAI ? "" : "text-right"}`}>
                  <div
                    className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-lg ${
                      isAI
                        ? "bg-slate-950/80 border border-white/10 text-slate-200 text-left"
                        : "bg-emerald-500 text-slate-950 font-medium"
                    }`}
                  >
                    <div className="whitespace-pre-line prose prose-invert max-w-none text-xs sm:text-sm">
                      {msg.content}
                    </div>

                    <span
                      className={`text-[10px] block mt-2 ${
                        isAI ? "text-slate-500" : "text-slate-900/70"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Optional Widget Rendering */}
                  {isAI && msg.widgetType === "savings_forecast" && (
                    <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-purple-300">
                          🎯 3-Month Savings Sprint Target
                        </span>
                        <span className="text-xs font-bold text-emerald-400">
                          {currencySymbol}20,000
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2 rounded-xl bg-white/5">
                          <span className="text-[10px] text-slate-400 block">Monthly Target</span>
                          <span className="font-bold text-white">{currencySymbol}6,667 / mo</span>
                        </div>
                        <div className="p-2 rounded-xl bg-white/5">
                          <span className="text-[10px] text-slate-400 block">Daily Discipline</span>
                          <span className="font-bold text-emerald-400">
                            {currencySymbol}222 / day
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {isAI && msg.widgetType === "spending_audit" && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-300">
                          🔍 Overspending Detection
                        </span>
                        <span className="text-xs font-bold text-amber-400">Dining & Leisure</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Dining spend is currently 18% above benchmark. Suggested soft cap:{" "}
                        <strong>{currencySymbol}3,000/week</strong>.
                      </p>
                    </div>
                  )}

                  {/* Suggested Follow-up Prompts */}
                  {isAI && msg.quickActions && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.quickActions.map((action) => (
                        <button
                          key={action}
                          onClick={() => handleSend(action)}
                          className="px-3 py-1 rounded-xl bg-white/5 hover:bg-purple-500/20 text-slate-300 hover:text-purple-300 border border-white/10 text-xs font-medium transition-colors"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-3xl bg-slate-950/80 border border-white/10 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Input & Quick Prompts Bar */}
        <div className="p-4 bg-slate-950/80 border-t border-white/10 space-y-3">
          {/* Quick Prompts Carousel */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-slate-400 shrink-0 font-medium mr-1 flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Prompts:
            </span>
            {quickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="px-3 py-1 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 whitespace-nowrap transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={`Ask FinFam AI about ${family.name}'s budget, goals, or savings...`}
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl glass-input text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isTyping || !inputPrompt.trim()}
              className="p-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
