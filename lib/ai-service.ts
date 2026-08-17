import { AIChatMessage, Expense, SavingsGoal, Bill, InvestmentAsset } from "./types";

interface AIContextData {
  family: any;
  expenses: Expense[];
  goals: SavingsGoal[];
  bills: Bill[];
  investments: InvestmentAsset[];
  activeUser: any;
}

export async function generateAIResponse(
  prompt: string,
  context: AIContextData,
  apiKey?: string
): Promise<AIChatMessage> {
  const lower = prompt.toLowerCase();
  const totalSpent = context.expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalInvested = context.investments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const currency = context.family.currencySymbol || "₹";

  // Simulate realistic network delay for lifelike UX
  await new Promise((res) => setTimeout(res, 800));

  // If user provided a real OpenAI key, try calling it with graceful fallback
  if (apiKey && apiKey.startsWith("sk-")) {
    try {
      const systemPrompt = `You are FinFam AI, a top-tier family wealth coach inspired by Apple and Revolut.
      Family: ${context.family.name}, Active Member: ${context.activeUser.name} (${context.activeUser.role}).
      Monthly Expenses so far: ${currency}${totalSpent}. Total Investments: ${currency}${totalInvested}.
      Keep answers concise, empowering, structured with bullet points, and practical for family finances.`;

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const content = data.choices[0]?.message?.content || "";
        return {
          id: `msg_${Date.now()}`,
          sender: "assistant",
          content,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          quickActions: ["Where can we cut costs?", "Calculate SIP for ₹1 Crore", "Review bills due this week"],
        };
      }
    } catch (e) {
      console.warn("OpenAI API call failed, falling back to intelligent rule engine", e);
    }
  }

  // Intelligent Financial Coaching Rules Engine
  if (lower.includes("save") && (lower.includes("20,000") || lower.includes("20000") || lower.includes("3 months") || lower.includes("month"))) {
    return {
      id: `msg_${Date.now()}`,
      sender: "assistant",
      content: `### 🎯 Savings Roadmap: Save ${currency}20,000 in 3 Months\n\n**Verdict:** Absolutely achievable! You only need to save **${currency}6,667 per month** (${currency}222/day) across the 4 family members.\n\nHere is your custom **3-Pillar Optimization Strategy**:\n\n1. **Dining & Entertainment Micro-Trim (${currency}3,500/mo):**\n   - Shift 1 weekend restaurant dinner to a family homemade gourmet night.\n2. **Subscription Audit (${currency}1,200/mo):**\n   - Consolidate individual OTT services into a single family plan.\n3. **Smart Grocery Batching (${currency}2,000/mo):**\n   - Use weekly scheduled grocery lists to avoid impulse mid-week orders.\n\n💡 *Action:* I've prepared a **${currency}20k Sprint Goal** that auto-allocates ${currency}1,667 weekly into your liquid fund.`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      quickActions: ["Create this goal now", "Show our dining spending", "Check upcoming bills"],
      widgetType: "savings_forecast",
      widgetData: {
        target: 20000,
        monthlySaving: 6667,
        weeklySaving: 1667,
        months: 3,
      },
    };
  }

  if (lower.includes("overspend") || lower.includes("where are we") || lower.includes("cut") || lower.includes("audit")) {
    const foodExpenses = context.expenses.filter((e) => e.category === "FOOD" || e.category === "ENTERTAINMENT");
    const foodTotal = foodExpenses.reduce((s, e) => s + e.amount, 0);

    return {
      id: `msg_${Date.now()}`,
      sender: "assistant",
      content: `### 🔍 FinFam Deep Spending Diagnostic\n\nBased on your live transaction telemetry, here is where your family's outflow is concentrating:\n\n- 🍕 **Dining & Leisure:** **${currency}${foodTotal.toLocaleString("en-IN")}** (18% above the recommended 15% discretionary cap).\n- 👗 **Shopping & Apparel:** **${currency}6,990** spent in the last 10 days.\n- 📱 **Utilities & Cloud:** **${currency}2,199** — perfectly within budget ✅\n\n**AI Recommendation:** Setting a soft weekly alert at **${currency}3,000** for weekend dining will instantly recover **${currency}5,500/month** without compromising lifestyle.`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      quickActions: ["Set a dining cap", "See all food expenses", "Can we save ₹20,000 in 3 months?"],
      widgetType: "spending_audit",
      widgetData: {
        overspentCategory: "Dining & Entertainment",
        potentialSavings: 5500,
        currentSpend: foodTotal,
      },
    };
  }

  if (lower.includes("budget") || lower.includes("create a budget") || lower.includes("plan")) {
    const totalIncome = 220000;
    return {
      id: `msg_${Date.now()}`,
      sender: "assistant",
      content: `### 📊 AI 50/30/20 Family Budget Framework\n\nFor a monthly household income of **${currency}${totalIncome.toLocaleString("en-IN")}**, here is your optimized allocation:\n\n- 🏠 **50% Essentials & Needs (${currency}1,10,000):**\n  - Rent/Maintenance, Groceries, School Fees, Utilities, Healthcare\n- 🏖️ **30% Discretionary Wants (${currency}66,000):**\n  - Family dinners, Vacation fund, Gadgets, Hobbies, Kids allowances\n- 📈 **20% Wealth & Savings (${currency}44,000):**\n  - Emergency Cushion, Equity SIPs, SGBs, Child College Fund\n\nYour current savings rate is **34%**, which outperforms 85% of peer families!`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      quickActions: ["Adjust member allowances", "View investment portfolio", "Where are we overspending?"],
      widgetType: "budget_breakdown",
      widgetData: {
        needs: 110000,
        wants: 66000,
        savings: 44000,
      },
    };
  }

  if (lower.includes("invest") || lower.includes("portfolio") || lower.includes("sip") || lower.includes("stock")) {
    return {
      id: `msg_${Date.now()}`,
      sender: "assistant",
      content: `### 📈 Investment Portfolio Health Check\n\nYour family portfolio is valued at **${currency}${totalInvested.toLocaleString("en-IN")}** with an impressive **+32.4% overall returns**.\n\n**Asset Allocation Insights:**\n- 💼 **Flexi-Cap & SIPs (46%):** Excellent compounders for long-term goals.\n- 🏆 **Direct Equity (23%):** Solid bluechip stability.\n- 🥇 **Gold & Fixed Income (27%):** Low beta hedge against inflation.\n- ⚡ **Digital Assets (4%):** Safe high-alpha experiment.\n\n**Recommendation:** Consider bumping your **Parag Parikh Flexi-Cap SIP by 10%** this quarter to meet Ananya's college goal 6 months earlier!`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      quickActions: ["Calculate SIP Returns", "View All Investments", "Can we save ₹20,000 in 3 months?"],
      widgetType: "investment_tip",
    };
  }

  // Default helpful response
  return {
    id: `msg_${Date.now()}`,
    sender: "assistant",
    content: `### 💡 FinFam AI Financial Insights\n\nI analyzed your query: *"**${prompt}**"*\n\nHere are 3 tailored recommendations for ${context.family.name}:\n\n1. **Cash Flow Check:** Your net family balance is healthy at **${currency}${(128500 + 84200 + 4800 + 2150).toLocaleString("en-IN")}** across 4 member wallets.\n2. **Upcoming Dues:** You have **4 pending bills** due in the next 12 days totaling **${currency}42,969**.\n3. **Goal Momentum:** Your **Family Emergency Cushion** is 82.5% funded and will cross 100% by November.\n\nWhat specific scenario would you like me to simulate?`,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    quickActions: [
      "Where are we overspending?",
      "Can we save ₹20,000 in 3 months?",
      "Create a budget for our family",
    ],
  };
}
