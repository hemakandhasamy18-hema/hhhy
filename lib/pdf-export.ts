import jsPDF from "jspdf";
import { Expense, Family, SavingsGoal, InvestmentAsset } from "./types";
import { formatCurrency, formatDate } from "./utils";

export function exportFinancialReportPDF(
  family: Family,
  expenses: Expense[],
  goals: SavingsGoal[],
  investments: InvestmentAsset[]
) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const currency = family.currencySymbol || "₹";
  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalInvested = investments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalGoalsTarget = goals.reduce((acc, curr) => acc + curr.targetAmount, 0);
  const totalGoalsSaved = goals.reduce((acc, curr) => acc + curr.currentAmount, 0);

  // Background Header
  doc.setFillColor(15, 23, 42); // #0F172A
  doc.rect(0, 0, 210, 45, "F");

  // Title & Brand
  doc.setTextColor(16, 185, 129); // Emerald
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("FinFam", 15, 20);

  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184); // Muted Slate
  doc.setFont("helvetica", "normal");
  doc.text("AI-POWERED FAMILY WEALTH & FINANCIAL REPORT", 15, 26);
  doc.text(`Generated for: ${family.name} | Date: ${new Date().toLocaleDateString()}`, 15, 34);

  // Summary Metrics Banner
  let y = 55;
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(15, y, 180, 26, 3, 3, "FD");

  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("TOTAL EXPENSES", 25, y + 8);
  doc.text("INVESTMENT WEALTH", 80, y + 8);
  doc.text("SAVINGS PROGRESS", 140, y + 8);

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(244, 63, 94); // Red/Rose
  doc.text(formatCurrency(totalSpent, family.currency, currency), 25, y + 18);

  doc.setTextColor(37, 99, 235); // Blue
  doc.text(formatCurrency(totalInvested, family.currency, currency), 80, y + 18);

  doc.setTextColor(16, 185, 129); // Emerald
  const goalPercent = Math.round((totalGoalsSaved / (totalGoalsTarget || 1)) * 100);
  doc.text(`${formatCurrency(totalGoalsSaved, family.currency, currency)} (${goalPercent}%)`, 140, y + 18);

  // Section 1: Recent Expenses
  y += 38;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("1. Household Expenses Breakdown", 15, y);

  y += 8;
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, 180, 7, "F");
  doc.setTextColor(51, 65, 85);
  doc.text("Date", 18, y + 5);
  doc.text("Description", 45, y + 5);
  doc.text("Category", 115, y + 5);
  doc.text("Spent By", 145, y + 5);
  doc.text("Amount", 175, y + 5);

  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);

  expenses.slice(0, 8).forEach((exp) => {
    doc.setTextColor(71, 85, 105);
    doc.text(formatDate(exp.date), 18, y);
    doc.text(exp.title.slice(0, 32), 45, y);
    doc.text(exp.category, 115, y);
    doc.text(exp.userName.split(" ")[0], 145, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(formatCurrency(exp.amount, family.currency, currency), 175, y);
    doc.setFont("helvetica", "normal");
    y += 6.5;
  });

  // Section 2: Goals Progress
  y += 6;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("2. Family Savings Milestones", 15, y);

  y += 8;
  doc.setFontSize(9);
  goals.slice(0, 4).forEach((g) => {
    const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 41, 59);
    doc.text(g.title, 18, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${formatCurrency(g.currentAmount, family.currency, currency)} / ${formatCurrency(
        g.targetAmount,
        family.currency,
        currency
      )} (${pct}%)`,
      130,
      y
    );
    y += 5.5;
  });

  // Section 3: Investments
  y += 6;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("3. Active Investment Holdings", 15, y);

  y += 8;
  doc.setFontSize(9);
  investments.slice(0, 4).forEach((inv) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 41, 59);
    doc.text(inv.name, 18, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(16, 185, 129);
    doc.text(`+${inv.returns.toFixed(1)}% gain`, 115, y);
    doc.setTextColor(15, 23, 42);
    doc.text(formatCurrency(inv.currentValue, family.currency, currency), 165, y);
    y += 5.5;
  });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text("FinFam Intelligent Wealth Platform • Confidential & Secure • www.finfam.ai", 45, 285);

  // Save the PDF
  doc.save(`${family.name.replace(/\s+/g, "_")}_FinFam_Report.pdf`);
}

export function exportExpensesCSV(family: Family, expenses: Expense[]) {
  const headers = ["ID", "Date", "Title", "Category", "Amount", "Spent By", "Payment Method", "Split", "Notes"];
  const rows = expenses.map((exp) => [
    exp.id,
    exp.date,
    `"${exp.title.replace(/"/g, '""')}"`,
    exp.category,
    exp.amount,
    `"${exp.userName}"`,
    exp.paymentMethod,
    exp.isSplit ? "YES" : "NO",
    `"${(exp.notes || "").replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${family.name.replace(/\s+/g, "_")}_Expenses_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
