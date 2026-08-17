"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glow?: "none" | "emerald" | "blue" | "gold" | "purple";
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  className,
  glow = "none",
  hoverEffect = true,
  ...props
}: GlassCardProps) {
  const glowStyles = {
    none: "",
    emerald: "hover:border-emerald-500/40 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.2)]",
    blue: "hover:border-blue-500/40 hover:shadow-[0_0_30px_-5px_rgba(37,99,235,0.2)]",
    gold: "hover:border-amber-500/40 hover:shadow-[0_0_30px_-5px_rgba(245,158,11,0.2)]",
    purple: "hover:border-purple-500/40 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.2)]",
  };

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -3, transition: { duration: 0.2 } } : undefined}
      className={cn(
        "relative rounded-3xl p-6 transition-all duration-300",
        "bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-2xl",
        glowStyles[glow],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
