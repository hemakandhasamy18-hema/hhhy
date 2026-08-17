import { Request, Response } from "express";
import { initialExpenses } from "../../lib/initial-data";

let expensesStore = [...initialExpenses];

export const getExpenses = async (req: Request, res: Response) => {
  res.json({ success: true, count: expensesStore.length, data: expensesStore });
};

export const createExpense = async (req: Request, res: Response) => {
  const { title, amount, category, userId, paymentMethod, notes, tags, isSplit, splitDetails, receiptUrl, isVoiceLogged } = req.body;
  
  if (!title || !amount) {
    return res.status(400).json({ success: false, error: "Title and amount are required" });
  }

  const newExpense = {
    id: `exp_${Date.now()}`,
    title,
    amount: Number(amount),
    category: category || "OTHER",
    date: new Date().toISOString(),
    userId: userId || "usr_rajesh",
    userName: "Rajesh Sharma",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    paymentMethod: paymentMethod || "UPI",
    notes,
    tags: tags || ["Family"],
    isSplit: Boolean(isSplit),
    splitDetails,
    receiptUrl,
    isVoiceLogged: Boolean(isVoiceLogged),
  };

  expensesStore.unshift(newExpense);
  res.status(201).json({ success: true, message: "Expense logged successfully", data: newExpense });
};

export const updateExpense = async (req: Request, res: Response) => {
  const { id } = req.params;
  const index = expensesStore.findIndex((e) => e.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: "Expense not found" });
  }
  expensesStore[index] = { ...expensesStore[index], ...req.body };
  res.json({ success: true, data: expensesStore[index] });
};

export const deleteExpense = async (req: Request, res: Response) => {
  const { id } = req.params;
  expensesStore = expensesStore.filter((e) => e.id !== id);
  res.json({ success: true, message: "Expense removed" });
};
