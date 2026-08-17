import { Request, Response } from "express";
import { generateAIResponse } from "../../lib/ai-service";
import { initialFamily, initialExpenses, initialSavingsGoals, initialBills, initialInvestments } from "../../lib/initial-data";

export const chatAI = async (req: Request, res: Response) => {
  const { prompt, apiKey } = req.body;
  const reply = await generateAIResponse(
    prompt || "Provide wealth advice",
    {
      family: initialFamily,
      expenses: initialExpenses,
      goals: initialSavingsGoals,
      bills: initialBills,
      investments: initialInvestments,
      activeUser: initialFamily.members[0],
    },
    apiKey
  );
  res.json({ success: true, message: reply });
};

export const budgetAnalysis = async (req: Request, res: Response) => {
  res.json({
    success: true,
    score: 88,
    grade: "A+",
    savingsRate: 34,
    recommendations: [
      "Keep weekend dining within ₹3,000 to save an extra ₹5,500/month.",
      "Emergency cushion is at 82.5% — top up ₹15,000 next month to complete 6-month goal.",
      "All 4 pending recurring bills are optimized for auto-debit.",
    ],
  });
};
