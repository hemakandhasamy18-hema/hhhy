export type Role = 'ADMIN' | 'PARENT' | 'CHILD';

export type ExpenseCategory =
  | 'FOOD'
  | 'TRANSPORT'
  | 'SHOPPING'
  | 'EDUCATION'
  | 'MEDICAL'
  | 'ENTERTAINMENT'
  | 'UTILITIES'
  | 'HOUSING'
  | 'INVESTMENTS'
  | 'INCOME'
  | 'OTHER';

export type BillStatus = 'PENDING' | 'PAID' | 'OVERDUE';
export type GoalStatus = 'IN_PROGRESS' | 'COMPLETED' | 'PAUSED';

export type NotificationType =
  | 'EXPENSE_ALERT'
  | 'BILL_REMINDER'
  | 'GOAL_MILESTONE'
  | 'ALLOWANCE_REQUEST'
  | 'AI_INSIGHT'
  | 'SYSTEM';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  role: Role;
  monthlyAllowance?: number;
  walletBalance: number;
  monthlyBudget: number;
}

export interface Family {
  id: string;
  name: string;
  currency: string;
  currencySymbol: string;
  totalBudget: number;
  members: User[];
  createdAt: string;
}

export interface SplitDetail {
  userId: string;
  userName: string;
  amount: number;
  percentage: number;
  paid: boolean;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  userId: string;
  userName: string;
  userAvatar: string;
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Cash' | 'Net Banking';
  receiptUrl?: string;
  isVoiceLogged?: boolean;
  isSplit?: boolean;
  splitDetails?: SplitDetail[];
  notes?: string;
  tags?: string[];
}

export interface Contribution {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  date: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  description: string;
  category: 'Emergency' | 'Vacation' | 'Education' | 'Car' | 'House' | 'Wedding' | 'Gadget';
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  status: GoalStatus;
  iconName: string;
  color: string;
  contributions: Contribution[];
  createdAt: string;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  category: string;
  dueDate: string;
  status: BillStatus;
  isRecurring: boolean;
  recurringType: 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
  provider: string;
  paidAt?: string;
  paidBy?: string;
  autoPay: boolean;
  accountNumber?: string;
}

export interface InvestmentAsset {
  id: string;
  name: string;
  type: 'MUTUAL_FUND' | 'STOCKS' | 'SIP' | 'FIXED_DEPOSIT' | 'GOLD' | 'CRYPTO';
  investedAmount: number;
  currentValue: number;
  returns: number; // percentage
  returnsAmount: number;
  allocationPercentage: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  sipMonthlyAmount?: number;
  lastUpdated: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  time: string;
  isRead: boolean;
  actionUrl?: string;
  amount?: number;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  quickActions?: string[];
  widgetType?: 'budget_breakdown' | 'savings_forecast' | 'spending_audit' | 'investment_tip' | 'goal_plan';
  widgetData?: any;
}

export interface FinancialHealthScore {
  score: number; // 0 to 100
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  savingsRate: number; // e.g. 32%
  expenseRatio: number; // e.g. 58%
  investmentHealth: number; // e.g. 85%
  debtToIncome: number; // e.g. 10%
  insights: string[];
}
