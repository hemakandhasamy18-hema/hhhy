"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { Modal } from "@/components/ui/modal";
import { parseVoiceTranscript, ParsedVoiceExpense } from "@/lib/voice-service";
import { formatCurrency } from "@/lib/utils";
import { Mic, MicOff, Sparkles, CheckCircle2, Volume2, Plus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface VoiceExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyExpense: (data: any) => void;
}

export function VoiceExpenseModal({ isOpen, onClose, onApplyExpense }: VoiceExpenseModalProps) {
  const { currency, currencySymbol } = useFinFam();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [parsedResult, setParsedResult] = useState<ParsedVoiceExpense | null>(null);

  const sampleVoicePrompts = [
    "Spent 450 rupees on groceries at D-Mart",
    "Paid 2500 for electricity bill with UPI",
    "Bought 850 coding book for Ananya",
    "Spent 1400 on family dinner at Belgian Waffle",
  ];

  const handleStartVoice = (sampleText?: string) => {
    setIsRecording(true);
    setParsedResult(null);

    // If Web Speech API exists
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      try {
        const SpeechRecognition =
          (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-IN";

        recognition.onresult = (event: any) => {
          const text = event.results[0][0].transcript;
          setTranscript(text);
          const parsed = parseVoiceTranscript(text);
          setParsedResult(parsed);
          setIsRecording(false);
        };

        recognition.onerror = () => {
          // Fallback simulation
          fallbackSimulate(sampleText || sampleVoicePrompts[0]);
        };

        recognition.start();
        return;
      } catch (e) {
        fallbackSimulate(sampleText || sampleVoicePrompts[0]);
        return;
      }
    }

    fallbackSimulate(sampleText || sampleVoicePrompts[0]);
  };

  const fallbackSimulate = (text: string) => {
    setTimeout(() => {
      setTranscript(text);
      const parsed = parseVoiceTranscript(text);
      setParsedResult(parsed);
      setIsRecording(false);
    }, 1800);
  };

  const handleApply = () => {
    if (!parsedResult) return;
    onApplyExpense({
      title: parsedResult.title,
      amount: parsedResult.amount,
      category: parsedResult.category,
      paymentMethod: parsedResult.paymentMethod,
      notes: parsedResult.notes,
      isVoiceLogged: true,
      tags: ["Voice Logged"],
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Voice-Powered Natural Expense Entry"
      subtitle="Speak naturally in English or Hindi — FinFam AI parses the merchant, category & amount"
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Animated Microphone Hub */}
        <div className="relative rounded-3xl bg-slate-950/80 border border-white/10 p-6 flex flex-col items-center justify-center min-h-[200px] text-center overflow-hidden">
          {/* Pulsing Voice Waves */}
          {isRecording && (
            <div className="flex items-center justify-center gap-1.5 mb-4">
              {[0.4, 0.8, 1.2, 0.6, 1.0, 0.5, 0.9, 0.3].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: ["12px", "48px", "16px"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.8,
                    delay: i * 0.1,
                    ease: "easeInOut",
                  }}
                  className="w-1.5 bg-gradient-to-t from-teal-500 to-emerald-400 rounded-full"
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => handleStartVoice()}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-2xl ${
              isRecording
                ? "bg-rose-500 text-white animate-pulse shadow-rose-500/40"
                : "bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 shadow-emerald-500/30 hover:scale-105"
            }`}
          >
            {isRecording ? <Mic className="w-8 h-8" /> : <Mic className="w-8 h-8 stroke-[2.5]" />}
          </button>

          <p className="text-xs font-semibold text-slate-300 mt-4">
            {isRecording ? "Listening... Speak your expense" : "Tap microphone to start speaking"}
          </p>
        </div>

        {/* Parsed Result Display */}
        {parsedResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  AI Voice Interpretation
                </span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                {parsedResult.confidence}% Accuracy
              </span>
            </div>

            <p className="text-xs text-slate-300 italic">"{transcript}"</p>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Title</span>
                <span className="font-semibold text-white">{parsedResult.title}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Category</span>
                <span className="font-semibold text-emerald-400">{parsedResult.category}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Amount</span>
                <span className="font-bold text-white">
                  {formatCurrency(parsedResult.amount, currency, currencySymbol)}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Sample Voice Prompts */}
        {!isRecording && !parsedResult && (
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400">Or Tap a Sample Voice Phrase:</span>
            <div className="space-y-1.5">
              {sampleVoicePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleStartVoice(prompt)}
                  className="w-full text-left p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-3.5 h-3.5 text-teal-400" />
                    <span>"{prompt}"</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-teal-400 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
          >
            Cancel
          </button>
          {parsedResult && (
            <button
              type="button"
              onClick={handleApply}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Ledger</span>
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
