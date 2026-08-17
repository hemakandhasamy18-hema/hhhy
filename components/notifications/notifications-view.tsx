"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  Bell,
  CheckCheck,
  Sparkles,
  AlertTriangle,
  Calendar,
  Award,
  CreditCard,
  Trash2,
  CheckCircle2,
} from "lucide-react";

export function NotificationsView() {
  const {
    notifications,
    markNotificationAsRead,
    clearAllNotifications,
    approveAllowanceRequest,
    activeUser,
    currency,
    currencySymbol,
  } = useFinFam();

  const [filterType, setFilterType] = useState<string>("ALL");

  const getNotifIcon = (type: string) => {
    switch (type) {
      case "EXPENSE_ALERT":
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      case "BILL_REMINDER":
        return <Calendar className="w-5 h-5 text-amber-400" />;
      case "GOAL_MILESTONE":
        return <Award className="w-5 h-5 text-emerald-400" />;
      case "ALLOWANCE_REQUEST":
        return <CreditCard className="w-5 h-5 text-blue-400" />;
      case "AI_INSIGHT":
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      default:
        return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  const filteredNotifs = notifications.filter((n) => {
    if (filterType === "ALL") return true;
    return n.type === filterType;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Notifications & Family Alerts
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time push notifications, bill due reminders & child allowance approvals
          </p>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={clearAllNotifications}
            className="px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto p-2 rounded-2xl bg-slate-900/60 border border-white/10 text-xs">
        {[
          { id: "ALL", label: "All Alerts" },
          { id: "EXPENSE_ALERT", label: "Expenses" },
          { id: "BILL_REMINDER", label: "Bills Due" },
          { id: "GOAL_MILESTONE", label: "Goal Milestones" },
          { id: "ALLOWANCE_REQUEST", label: "Allowances" },
          { id: "AI_INSIGHT", label: "AI Insights" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl font-semibold shrink-0 transition-all ${
              filterType === tab.id
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">
            <CheckCheck className="w-12 h-12 mx-auto mb-3 text-slate-600" />
            You're all caught up! No notifications in this tab.
          </div>
        ) : (
          filteredNotifs.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                !notif.isRead
                  ? "bg-white/5 border-emerald-500/30 shadow-md shadow-emerald-500/5"
                  : "bg-white/[0.02] border-white/5 opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shrink-0">
                  {getNotifIcon(notif.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white truncate">{notif.title}</h4>
                    <span className="text-[10px] text-slate-500 shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{notif.message}</p>
                </div>
              </div>

              {/* Action */}
              {notif.type === "ALLOWANCE_REQUEST" &&
                (activeUser.role === "ADMIN" || activeUser.role === "PARENT") &&
                !notif.isRead &&
                notif.amount && (
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        approveAllowanceRequest(notif.id, "usr_rohan", notif.amount || 500);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/25 transition-all"
                    >
                      Approve & Transfer {formatCurrency(notif.amount, currency, currencySymbol)}
                    </button>
                  </div>
                )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
