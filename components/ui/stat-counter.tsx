"use client";

import React, { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/utils";

interface StatCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  isCurrency?: boolean;
  currency?: string;
}

export function StatCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1000,
  isCurrency = false,
  currency = "INR",
}: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startVal = 0;
    const targetVal = value;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuad = (t: number) => t * (2 - t);
      const current = Math.floor(startVal + (targetVal - startVal) * easeOutQuad(progress));
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setDisplayValue(targetVal);
      }
    };

    requestAnimationFrame(animateCount);
  }, [value, duration]);

  if (isCurrency) {
    return <span>{formatCurrency(displayValue, currency, prefix || "₹")}</span>;
  }

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}
