"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { SplashScreen } from "@/components/onboarding/splash-screen";
import { OnboardingCarousel } from "@/components/onboarding/onboarding-carousel";
import { AuthScreen } from "@/components/onboarding/auth-modal";
import { FamilySetupWizard } from "@/components/onboarding/family-setup-wizard";
import { Header } from "@/components/navigation/header";
import { Sidebar } from "@/components/navigation/sidebar";
import { MobileNavBar } from "@/components/navigation/mobile-nav-bar";
import { OverviewMetrics } from "@/components/dashboard/overview-metrics";
import { AIInsightBanner } from "@/components/dashboard/ai-insight-banner";
import { QuickActionsDock } from "@/components/dashboard/quick-actions-dock";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { ExpenseHub } from "@/components/expenses/expense-hub";
import { WalletView } from "@/components/wallet/wallet-view";
import { GoalsView } from "@/components/goals/goals-view";
import { BillsView } from "@/components/bills/bills-view";
import { InvestmentsView } from "@/components/investments/investments-view";
import { AICoachView } from "@/components/ai/ai-coach-view";
import { AnalyticsView } from "@/components/analytics/analytics-view";
import { NotificationsView } from "@/components/notifications/notifications-view";
import { SettingsView } from "@/components/settings/settings-view";

// Modals
import { AddExpenseModal } from "@/components/expenses/add-expense-modal";
import { ReceiptOCRModal } from "@/components/expenses/receipt-ocr-modal";
import { VoiceExpenseModal } from "@/components/expenses/voice-expense-modal";
import { SplitBillModal } from "@/components/expenses/split-bill-modal";

import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { currentScreen, setCurrentScreen } = useFinFam();

  // Modal Triggers
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isReceiptScanOpen, setIsReceiptScanOpen] = useState(false);
  const [isVoiceExpenseOpen, setIsVoiceExpenseOpen] = useState(false);
  const [isSplitExpenseOpen, setIsSplitExpenseOpen] = useState(false);

  const [modalInitialData, setModalInitialData] = useState<any>(null);

  const handleApplyFromOCR = (data: any) => {
    setModalInitialData(data);
    setIsAddExpenseOpen(true);
  };

  const handleApplyFromVoice = (data: any) => {
    setModalInitialData(data);
    setIsAddExpenseOpen(true);
  };

  // Full-screen Onboarding & Splash flow
  if (currentScreen === "splash") {
    return <SplashScreen />;
  }

  if (currentScreen === "onboarding") {
    return <OnboardingCarousel />;
  }

  if (currentScreen === "auth") {
    return <AuthScreen />;
  }

  if (currentScreen === "create_family") {
    return <FamilySetupWizard />;
  }

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] flex flex-col finfam-ambient-bg selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        onOpenAddExpense={() => {
          setModalInitialData(null);
          setIsAddExpenseOpen(true);
        }}
        onOpenVoiceExpense={() => setIsVoiceExpenseOpen(true)}
        onOpenReceiptScan={() => setIsReceiptScanOpen(true)}
      />

      {/* Main Body */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto pb-20 md:pb-10">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Dynamic Screen View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {currentScreen === "dashboard" && (
                <div className="space-y-6">
                  {/* AI Live Insight Banner */}
                  <AIInsightBanner />

                  {/* Top Metrics Cards & Budget Bar */}
                  <OverviewMetrics />

                  {/* Quick Shortcuts Dock */}
                  <QuickActionsDock
                    onOpenAddExpense={() => {
                      setModalInitialData(null);
                      setIsAddExpenseOpen(true);
                    }}
                    onOpenReceiptScan={() => setIsReceiptScanOpen(true)}
                    onOpenVoiceExpense={() => setIsVoiceExpenseOpen(true)}
                    onOpenSplitExpense={() => setIsSplitExpenseOpen(true)}
                    onOpenTransfer={() => setCurrentScreen("wallet")}
                    onOpenAIChat={() => setCurrentScreen("ai")}
                    onOpenBills={() => setCurrentScreen("bills")}
                  />

                  {/* Charts (Weekly Telemetry & Categories) */}
                  <SpendingChart />

                  {/* Recent Family Transactions Ledger */}
                  <RecentTransactions
                    onViewAll={() => setCurrentScreen("expenses")}
                  />
                </div>
              )}

              {currentScreen === "expenses" && (
                <ExpenseHub
                  onOpenAddExpense={() => {
                    setModalInitialData(null);
                    setIsAddExpenseOpen(true);
                  }}
                  onOpenReceiptScan={() => setIsReceiptScanOpen(true)}
                  onOpenVoiceExpense={() => setIsVoiceExpenseOpen(true)}
                  onOpenSplitExpense={() => setIsSplitExpenseOpen(true)}
                />
              )}

              {currentScreen === "wallet" && <WalletView />}

              {currentScreen === "goals" && <GoalsView />}

              {currentScreen === "bills" && <BillsView />}

              {currentScreen === "investments" && <InvestmentsView />}

              {currentScreen === "ai" && <AICoachView />}

              {currentScreen === "analytics" && <AnalyticsView />}

              {currentScreen === "notifications" && <NotificationsView />}

              {currentScreen === "settings" && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNavBar
        onOpenAddExpense={() => {
          setModalInitialData(null);
          setIsAddExpenseOpen(true);
        }}
      />

      {/* Global Interactive Modals */}
      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => {
          setIsAddExpenseOpen(false);
          setModalInitialData(null);
        }}
        initialData={modalInitialData}
      />

      <ReceiptOCRModal
        isOpen={isReceiptScanOpen}
        onClose={() => setIsReceiptScanOpen(false)}
        onApplyExpense={handleApplyFromOCR}
      />

      <VoiceExpenseModal
        isOpen={isVoiceExpenseOpen}
        onClose={() => setIsVoiceExpenseOpen(false)}
        onApplyExpense={handleApplyFromVoice}
      />

      <SplitBillModal
        isOpen={isSplitExpenseOpen}
        onClose={() => setIsSplitExpenseOpen(false)}
      />
    </div>
  );
}
