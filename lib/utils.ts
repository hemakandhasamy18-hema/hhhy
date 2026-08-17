import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = "INR", symbol: string = "₹"): string {
  if (currency === "INR" || symbol === "₹") {
    return `${symbol}${amount.toLocaleString("en-IN")}`;
  }
  return `${symbol}${amount.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export function formatTimeAgo(dateString: string): string {
  try {
    const now = new Date();
    const past = new Date(dateString);
    const diffInMs = now.getTime() - past.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return formatDate(dateString);
  } catch {
    return dateString;
  }
}

export function getCategoryBadgeColor(category: string): { bg: string; text: string; border: string; glow: string } {
  switch (category?.toUpperCase()) {
    case "FOOD":
      return { bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-500/30", glow: "shadow-emerald-500/20" };
    case "TRANSPORT":
      return { bg: "bg-blue-500/15", text: "text-blue-400", border: "border-blue-500/30", glow: "shadow-blue-500/20" };
    case "SHOPPING":
      return { bg: "bg-purple-500/15", text: "text-purple-400", border: "border-purple-500/30", glow: "shadow-purple-500/20" };
    case "EDUCATION":
      return { bg: "bg-amber-500/15", text: "text-amber-400", border: "border-amber-500/30", glow: "shadow-amber-500/20" };
    case "MEDICAL":
      return { bg: "bg-rose-500/15", text: "text-rose-400", border: "border-rose-500/30", glow: "shadow-rose-500/20" };
    case "ENTERTAINMENT":
      return { bg: "bg-pink-500/15", text: "text-pink-400", border: "border-pink-500/30", glow: "shadow-pink-500/20" };
    case "UTILITIES":
      return { bg: "bg-cyan-500/15", text: "text-cyan-400", border: "border-cyan-500/30", glow: "shadow-cyan-500/20" };
    case "HOUSING":
      return { bg: "bg-indigo-500/15", text: "text-indigo-400", border: "border-indigo-500/30", glow: "shadow-indigo-500/20" };
    case "INVESTMENTS":
      return { bg: "bg-teal-500/15", text: "text-teal-400", border: "border-teal-500/30", glow: "shadow-teal-500/20" };
    default:
      return { bg: "bg-slate-500/15", text: "text-slate-400", border: "border-slate-500/30", glow: "shadow-slate-500/20" };
  }
}
