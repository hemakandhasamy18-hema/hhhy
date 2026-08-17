"use client";

import React, { useState } from "react";
import { useFinFam } from "@/lib/store";
import { Bell, CheckCheck, Sparkles, AlertTriangle, Calendar, Award, CreditCard, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "@/lib/utils";

export function NotificationPopover() {
  const {
    notifications,
    markNotificationAsRead,
    clearAllNotifications,
    approveAllowanceRequest,
    activeUser,
    currency,
    currencySymbol,
  } = useFinFam();

  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getNotifIcon = (type: string) => {
    switch (type) {
      case "EXPENSE_ALERT":
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      case "BILL_REMINDER":
        return <Calendar className="w-4 h-4 text-amber-400" />;
      case "GOAL_MILESTONE":
        return <Award className="w-4 h-4 text-emerald-400" />;
      case "ALLOWANCE_REQUEST":
        return <CreditCard className="w-4 h-4 text-blue-400" />;
      case "AI_INSIGHT":
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-slate-950 shadow-lg shadow-emerald-500/50 animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl backdrop-blur-2xl p-4 z-50 max-h-[85vh] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-white text-sm">Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium border border-emerald-500/30">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {notifications.length > 0 && (
                    <button
                      onClick={clearAllNotifications}
                      className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* List */}
              <div className="overflow-y-auto space-y-2 mt-3 pr-1 divide-y divide-white/5">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    <CheckCheck className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                    You're all caught up! No notifications.
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className={`pt-2.5 first:pt-0 pb-1.5 rounded-2xl p-2.5 transition-colors cursor-pointer ${
                        !notif.isRead ? "bg-white/5 border border-white/10" : "hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-white/5 border border-white/10 mt-0.5">
                          {getNotifIcon(notif.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-semibold text-white truncate">{notif.title}</p>
                            <span className="text-[10px] text-slate-500 shrink-0">{notif.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">{notif.message}</p>

                          {/* Allowance Approval Action */}
                          {notif.type === "ALLOWANCE_REQUEST" &&
                            (activeUser.role === "ADMIN" || activeUser.role === "PARENT") &&
                            !notif.isRead &&
                            notif.amount && (
                              <div className="mt-2.5 flex items-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    approveAllowanceRequest(notif.id, "usr_rohan", notif.amount || 500);
                                  }}
                                  className="px-3 py-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-[11px] transition-all shadow-md shadow-emerald-500/20"
                                >
                                  Approve & Send {formatCurrency(notif.amount, currency, currencySymbol)}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    markNotificationAsRead(notif.id);
                                  }}
                                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 text-[11px]"
                                >
                                  Decline
                                </button>
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
