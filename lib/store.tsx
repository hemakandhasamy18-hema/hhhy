"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import confetti from "canvas-confetti";
import {
  Family,
  User,
  Expense,
  SavingsGoal,
  Bill,
  InvestmentAsset,
  NotificationItem,
  AIChatMessage,
  FinancialHealthScore,
  ExpenseCategory,
} from "./types";
import {
  initialFamily,
  initialExpenses,
  initialSavingsGoals,
  initialBills,
  initialInvestments,
  initialNotifications,
  initialAIChat,
  initialHealthScore,
} from "./initial-data";
import { generateAIResponse } from "./ai-service";

export type AppScreen =
  | "splash"
  | "onboarding"
  | "auth"
  | "create_family"
  | "dashboard"
  | "expenses"
  | "wallet"
  | "goals"
  | "bills"
  | "investments"
  | "ai"
  | "analytics"
  | "notifications"
  | "settings";

interface FinFamStoreContextType {
  currentScreen: AppScreen;
  setCurrentScreen: (screen: AppScreen) => void;
  family: Family;
  setFamily: (family: Family) => void;
  activeUser: User;
  setActiveUser: (user: User) => void;
  expenses: Expense[];
  goals: SavingsGoal[];
  bills: Bill[];
  investments: InvestmentAsset[];
  notifications: NotificationItem[];
  chatMessages: AIChatMessage[];
  healthScore: FinancialHealthScore;
  openAIKey: string;
  setOpenAIKey: (key: string) => void;
  currency: string;
  currencySymbol: string;
  setCurrency: (curr: string, symbol: string) => void;

  // Actions
  addExpense: (expense: Omit<Expense, "id" | "userName" | "userAvatar">) => void;
  deleteExpense: (id: string) => void;
  addGoal: (goal: Omit<SavingsGoal, "id" | "createdAt" | "contributions">) => void;
  contributeToGoal: (goalId: string, amount: number) => void;
  addBill: (bill: Omit<Bill, "id">) => void;
  payBill: (billId: string) => void;
  toggleBillAutoPay: (billId: string) => void;
  addInvestment: (asset: Omit<InvestmentAsset, "id" | "lastUpdated">) => void;
  transferWalletFunds: (fromUserId: string, toUserId: string, amount: number, note?: string) => void;
  requestAllowance: (childId: string, amount: number, reason: string) => void;
  approveAllowanceRequest: (notifId: string, childId: string, amount: number) => void;
  sendAIChat: (prompt: string) => Promise<void>;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  resetDemoData: () => void;
}

const FinFamContext = createContext<FinFamStoreContextType | undefined>(undefined);

export function FinFamProvider({ children }: { children: React.ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("splash");
  const [family, setFamilyState] = useState<Family>(initialFamily);
  const [activeUser, setActiveUserState] = useState<User>(initialFamily.members[0]);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [goals, setGoals] = useState<SavingsGoal[]>(initialSavingsGoals);
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [investments, setInvestments] = useState<InvestmentAsset[]>(initialInvestments);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [chatMessages, setChatMessages] = useState<AIChatMessage[]>(initialAIChat);
  const [healthScore] = useState<FinancialHealthScore>(initialHealthScore);
  const [openAIKey, setOpenAIKeyState] = useState<string>("");
  const [currency, setCurrencyState] = useState<string>("INR");
  const [currencySymbol, setCurrencySymbolState] = useState<string>("₹");

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedFam = localStorage.getItem("finfam_family");
      if (savedFam) setFamilyState(JSON.parse(savedFam));

      const savedExp = localStorage.getItem("finfam_expenses");
      if (savedExp) setExpenses(JSON.parse(savedExp));

      const savedGoals = localStorage.getItem("finfam_goals");
      if (savedGoals) setGoals(JSON.parse(savedGoals));

      const savedBills = localStorage.getItem("finfam_bills");
      if (savedBills) setBills(JSON.parse(savedBills));

      const savedInv = localStorage.getItem("finfam_investments");
      if (savedInv) setInvestments(JSON.parse(savedInv));

      const savedKey = localStorage.getItem("finfam_openai_key");
      if (savedKey) setOpenAIKeyState(savedKey);

      const hasOnboarded = localStorage.getItem("finfam_has_onboarded");
      if (hasOnboarded) {
        setCurrentScreen("dashboard");
      }
    } catch (e) {
      console.warn("Storage hydration error", e);
    }
  }, []);

  // Save changes
  useEffect(() => {
    try {
      localStorage.setItem("finfam_expenses", JSON.stringify(expenses));
    } catch {}
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem("finfam_goals", JSON.stringify(goals));
    } catch {}
  }, [goals]);

  useEffect(() => {
    try {
      localStorage.setItem("finfam_bills", JSON.stringify(bills));
    } catch {}
  }, [bills]);

  useEffect(() => {
    try {
      localStorage.setItem("finfam_investments", JSON.stringify(investments));
    } catch {}
  }, [investments]);

  useEffect(() => {
    try {
      localStorage.setItem("finfam_family", JSON.stringify(family));
    } catch {}
  }, [family]);

  const setCurrency = (curr: string, symbol: string) => {
    setCurrencyState(curr);
    setCurrencySymbolState(symbol);
    setFamilyState((prev) => ({ ...prev, currency: curr, currencySymbol: symbol }));
  };

  const setOpenAIKey = (key: string) => {
    setOpenAIKeyState(key);
    localStorage.setItem("finfam_openai_key", key);
  };

  const addExpense = (expData: Omit<Expense, "id" | "userName" | "userAvatar">) => {
    const user = family.members.find((m) => m.id === expData.userId) || activeUser;
    const newExpense: Expense = {
      ...expData,
      id: `exp_${Date.now()}`,
      userName: user.name,
      userAvatar: user.avatar,
    };

    setExpenses((prev) => [newExpense, ...prev]);

    // Deduct from member's wallet balance
    setFamilyState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === user.id ? { ...m, walletBalance: Math.max(0, m.walletBalance - expData.amount) } : m
      ),
    }));

    // Trigger alert if high expense
    if (expData.amount > 5000) {
      setNotifications((prev) => [
        {
          id: `notif_${Date.now()}`,
          title: `⚠️ High Expense Logged: ${expData.title}`,
          message: `${user.name} recorded an expense of ${currencySymbol}${expData.amount.toLocaleString("en-IN")}.`,
          type: "EXPENSE_ALERT",
          time: "Just now",
          isRead: false,
          amount: expData.amount,
        },
        ...prev,
      ]);
    }
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const addGoal = (goalData: Omit<SavingsGoal, "id" | "createdAt" | "contributions">) => {
    const newGoal: SavingsGoal = {
      ...goalData,
      id: `goal_${Date.now()}`,
      createdAt: new Date().toISOString(),
      contributions: [],
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const contributeToGoal = (goalId: string, amount: number) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const newCurrent = g.currentAmount + amount;
          const wasCompleted = g.status === "COMPLETED";
          const isNowCompleted = newCurrent >= g.targetAmount;

          if (isNowCompleted && !wasCompleted) {
            confetti({
              particleCount: 120,
              spread: 80,
              origin: { y: 0.6 },
              colors: ["#10B981", "#2563EB", "#F59E0B", "#8B5CF6"],
            });
          }

          return {
            ...g,
            currentAmount: newCurrent,
            status: isNowCompleted ? "COMPLETED" : g.status,
            contributions: [
              {
                id: `c_${Date.now()}`,
                userId: activeUser.id,
                userName: activeUser.name,
                amount,
                date: new Date().toISOString().slice(0, 10),
              },
              ...g.contributions,
            ],
          };
        }
        return g;
      })
    );

    // Deduct from active user balance
    setFamilyState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === activeUser.id ? { ...m, walletBalance: Math.max(0, m.walletBalance - amount) } : m
      ),
    }));

    // Add milestone notification
    setNotifications((prev) => [
      {
        id: `notif_${Date.now()}`,
        title: `🎉 Savings Goal Deposit!`,
        message: `${activeUser.name} deposited ${currencySymbol}${amount.toLocaleString("en-IN")}.`,
        type: "GOAL_MILESTONE",
        time: "Just now",
        isRead: false,
        amount,
      },
      ...prev,
    ]);
  };

  const addBill = (billData: Omit<Bill, "id">) => {
    const newBill: Bill = {
      ...billData,
      id: `bill_${Date.now()}`,
    };
    setBills((prev) => [newBill, ...prev]);
  };

  const payBill = (billId: string) => {
    setBills((prev) =>
      prev.map((b) => {
        if (b.id === billId) {
          return {
            ...b,
            status: "PAID",
            paidAt: new Date().toISOString(),
            paidBy: activeUser.name,
          };
        }
        return b;
      })
    );

    const bill = bills.find((b) => b.id === billId);
    if (bill) {
      // Add to expenses automatically
      addExpense({
        title: `Bill: ${bill.title}`,
        amount: bill.amount,
        category: "UTILITIES",
        date: new Date().toISOString(),
        userId: activeUser.id,
        paymentMethod: "UPI",
        notes: `Paid via 1-Click Razorpay: Ref #${Math.floor(100000 + Math.random() * 900000)}`,
        tags: ["Bill", bill.category],
      });

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#10B981", "#3B82F6"],
      });
    }
  };

  const toggleBillAutoPay = (billId: string) => {
    setBills((prev) =>
      prev.map((b) => (b.id === billId ? { ...b, autoPay: !b.autoPay } : b))
    );
  };

  const addInvestment = (assetData: Omit<InvestmentAsset, "id" | "lastUpdated">) => {
    const newAsset: InvestmentAsset = {
      ...assetData,
      id: `inv_${Date.now()}`,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };
    setInvestments((prev) => [newAsset, ...prev]);
  };

  const transferWalletFunds = (fromUserId: string, toUserId: string, amount: number, note?: string) => {
    const fromUser = family.members.find((m) => m.id === fromUserId);
    const toUser = family.members.find((m) => m.id === toUserId);
    if (!fromUser || !toUser) return;

    setFamilyState((prev) => ({
      ...prev,
      members: prev.members.map((m) => {
        if (m.id === fromUserId) return { ...m, walletBalance: Math.max(0, m.walletBalance - amount) };
        if (m.id === toUserId) return { ...m, walletBalance: m.walletBalance + amount };
        return m;
      }),
    }));

    setNotifications((prev) => [
      {
        id: `notif_${Date.now()}`,
        title: `💸 Wallet Transfer Completed`,
        message: `${fromUser.name} sent ${currencySymbol}${amount.toLocaleString("en-IN")} to ${toUser.name}. ${note ? `(${note})` : ""}`,
        type: "SYSTEM",
        time: "Just now",
        isRead: false,
        amount,
      },
      ...prev,
    ]);

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.65 },
    });
  };

  const requestAllowance = (childId: string, amount: number, reason: string) => {
    const child = family.members.find((m) => m.id === childId) || activeUser;
    setNotifications((prev) => [
      {
        id: `notif_req_${Date.now()}`,
        title: `💳 Allowance Request: ${child.name}`,
        message: `${child.name} requested ${currencySymbol}${amount.toLocaleString("en-IN")} for: "${reason}"`,
        type: "ALLOWANCE_REQUEST",
        time: "Just now",
        isRead: false,
        amount,
      },
      ...prev,
    ]);
  };

  const approveAllowanceRequest = (notifId: string, childId: string, amount: number) => {
    // Transfer from Admin/Parent to child
    transferWalletFunds(activeUser.id, childId, amount, "Approved Allowance Request");
    markNotificationAsRead(notifId);
  };

  const sendAIChat = async (prompt: string) => {
    const userMsg: AIChatMessage = {
      id: `msg_user_${Date.now()}`,
      sender: "user",
      content: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, userMsg]);

    const aiMsg = await generateAIResponse(
      prompt,
      {
        family,
        expenses,
        goals,
        bills,
        investments,
        activeUser,
      },
      openAIKey
    );

    setChatMessages((prev) => [...prev, aiMsg]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const resetDemoData = () => {
    setFamilyState(initialFamily);
    setActiveUserState(initialFamily.members[0]);
    setExpenses(initialExpenses);
    setGoals(initialSavingsGoals);
    setBills(initialBills);
    setInvestments(initialInvestments);
    setNotifications(initialNotifications);
    setChatMessages(initialAIChat);
    localStorage.clear();
  };

  return (
    <FinFamContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        family,
        setFamily: setFamilyState,
        activeUser,
        setActiveUser: setActiveUserState,
        expenses,
        goals,
        bills,
        investments,
        notifications,
        chatMessages,
        healthScore,
        openAIKey,
        setOpenAIKey,
        currency,
        currencySymbol,
        setCurrency,
        addExpense,
        deleteExpense,
        addGoal,
        contributeToGoal,
        addBill,
        payBill,
        toggleBillAutoPay,
        addInvestment,
        transferWalletFunds,
        requestAllowance,
        approveAllowanceRequest,
        sendAIChat,
        markNotificationAsRead,
        clearAllNotifications,
        resetDemoData,
      }}
    >
      {children}
    </FinFamContext.Provider>
  );
}

export function useFinFam() {
  const context = useContext(FinFamContext);
  if (!context) {
    throw new Error("useFinFam must be used within a FinFamProvider");
  }
  return context;
}
