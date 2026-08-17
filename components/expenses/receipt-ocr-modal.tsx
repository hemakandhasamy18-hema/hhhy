"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { Modal } from "@/components/ui/modal";
import { parseReceiptOCR, OCRScanResult } from "@/lib/ocr-service";
import { formatCurrency } from "@/lib/utils";
import {
  Camera,
  Upload,
  Sparkles,
  CheckCircle2,
  ScanLine,
  FileText,
  Plus,
  RefreshCw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ReceiptOCRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyExpense: (data: any) => void;
}

export function ReceiptOCRModal({ isOpen, onClose, onApplyExpense }: ReceiptOCRModalProps) {
  const { currency, currencySymbol } = useFinFam();
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<OCRScanResult | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<string>("Nature's Basket Gourmet Mart");

  const sampleReceipts = [
    {
      name: "Nature's Basket Gourmet Mart",
      type: "Grocery & Pantry",
      amount: 3240,
      badge: "FOOD",
      icon: "🛒",
    },
    {
      name: "The Belgian Waffle & Bistro",
      type: "Weekend Family Dining",
      amount: 1450,
      badge: "FOOD",
      icon: "🧇",
    },
    {
      name: "Apollo Pharmacy & Healthcare",
      type: "Prescriptions & Tests",
      amount: 2890,
      badge: "MEDICAL",
      icon: "💊",
    },
    {
      name: "Shell EV Supercharging Hub",
      type: "Fast Charging & Toll",
      amount: 1280,
      badge: "TRANSPORT",
      icon: "⚡",
    },
  ];

  const handleStartScan = async (receiptName?: string) => {
    setScanning(true);
    setScanResult(null);
    const targetName = receiptName || selectedPreset;
    const result = await parseReceiptOCR(targetName);
    setScanning(false);
    setScanResult(result);
  };

  const handleApplyToLedger = () => {
    if (!scanResult) return;
    onApplyExpense({
      title: scanResult.merchant,
      amount: scanResult.amount,
      category: scanResult.category,
      paymentMethod: scanResult.paymentMethod,
      notes: `OCR Scanned: ${scanResult.items.map((i) => `${i.name} (${currencySymbol}${i.price})`).join(", ")}`,
      tags: scanResult.tags,
      receiptUrl: "https://images.unsplash.com/photo-1554415707-9e49016a3249?w=500&auto=format&fit=crop&q=80",
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AI Smart Receipt OCR Scanner"
      subtitle="Extract merchant, items, taxes & amount with 98% accuracy"
      maxWidth="xl"
    >
      <div className="space-y-6">
        {/* Visual Scanner Area */}
        <div className="relative rounded-3xl bg-slate-950/80 border border-white/10 p-6 flex flex-col items-center justify-center min-h-[220px] overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:2rem_2rem]" />

          {/* Animated Laser Scanning Beam */}
          {scanning && (
            <motion.div
              initial={{ top: "0%" }}
              animate={{ top: "95%" }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 shadow-[0_0_15px_#10b981] z-20"
            />
          )}

          {scanning ? (
            <div className="text-center space-y-3 z-10">
              <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto animate-pulse">
                <ScanLine className="w-8 h-8 stroke-[2.5]" />
              </div>
              <p className="text-sm font-bold text-white">AI Vision Processing Receipt...</p>
              <p className="text-xs text-slate-400">Detecting merchant, GST numbers & line items</p>
            </div>
          ) : scanResult ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full space-y-4 z-10"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{scanResult.merchant}</h4>
                    <p className="text-[11px] text-slate-400">Confidence Score: {scanResult.confidence}%</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xl font-black text-emerald-400">
                    {formatCurrency(scanResult.amount, currency, currencySymbol)}
                  </span>
                  <p className="text-[10px] text-slate-400">Incl. Tax {currencySymbol}{scanResult.taxAmount}</p>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {scanResult.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-xl bg-white/5 text-xs text-slate-300"
                  >
                    <span>{item.name}</span>
                    <span className="font-mono font-semibold text-white">
                      {formatCurrency(item.price, currency, currencySymbol)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="text-center space-y-3 z-10">
              <div className="w-14 h-14 rounded-3xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center mx-auto">
                <Camera className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Scan or Choose a Sample Receipt</p>
                <p className="text-xs text-slate-400 mt-0.5">Supports PNG, JPG, WebP, Camera Capture</p>
              </div>
            </div>
          )}
        </div>

        {/* Sample Receipts Quick Selector */}
        {!scanResult && !scanning && (
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400">Quick Test Receipts</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sampleReceipts.map((rec) => (
                <button
                  key={rec.name}
                  type="button"
                  onClick={() => {
                    setSelectedPreset(rec.name);
                    handleStartScan(rec.name);
                  }}
                  className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{rec.icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-white group-hover:text-emerald-400 transition-colors truncate max-w-[150px]">
                        {rec.name}
                      </p>
                      <p className="text-[10px] text-slate-400">{rec.type}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    {formatCurrency(rec.amount, currency, currencySymbol)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          {scanResult ? (
            <>
              <button
                type="button"
                onClick={() => setScanResult(null)}
                className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Scan Another</span>
              </button>
              <button
                type="button"
                onClick={handleApplyToLedger}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Auto-Fill into Ledger</span>
              </button>
            </>
          ) : (
            <div className="w-full flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleStartScan()}
                disabled={scanning}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Run AI OCR Scan</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
