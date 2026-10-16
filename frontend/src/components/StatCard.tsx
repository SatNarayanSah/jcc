"use client";

import React from "react";
import { Activity } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  icon: any;
  trend?: string;
  color?: string;
  loading?: boolean;
}

export default function StatCard({ label, value, icon: Icon, trend, color = "primary", loading }: StatCardProps) {
  if (loading) {
    return (
      <div className="bg-[var(--card)] p-3 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3 animate-pulse">
        <div className="w-8 h-8 rounded-lg bg-gray-100 shrink-0"></div>
        <div className="flex-1 space-y-2">
          <div className="h-2 bg-gray-100 rounded w-1/2"></div>
          <div className="h-4 bg-gray-100 rounded w-3/4"></div>
        </div>
      </div>
    );
  }
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-[var(--card)] p-3 rounded-lg shadow-sm border border-gray-100 transition-all duration-300 flex items-center gap-3"
    >
      <div className="p-2 rounded-lg bg-[var(--background)] text-primary shrink-0">
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[9px] text-gray-400 font-black uppercase tracking-wider leading-none truncate">{label}</p>
        <div className="flex items-baseline gap-2 mt-1">
          <h3 className="text-lg font-black text-primary leading-none tracking-tight">{value}</h3>
          {trend && (
            <span className={`text-[8px] font-bold ${
              trend.startsWith("+") ? "text-green-600" : "text-red-600"
            }`}>
              {trend}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
