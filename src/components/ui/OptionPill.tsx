"use client";

import { motion } from "framer-motion";

interface OptionPillProps {
  label: string;
  selected?: boolean;
  color?: string;
  onClick?: () => void;
}

export function OptionPill({ label, selected = false, color, onClick }: OptionPillProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
        selected
          ? "bg-gradient-to-r from-red-600/30 to-orange-500/30 border border-red-500/50 text-white shadow-lg shadow-red-500/10"
          : "bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20"
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      {color && (
        <span
          className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      {label}
      {selected && (
        <motion.span
          layoutId="selectedIndicator"
          className="absolute inset-0 rounded-xl border border-red-400/30"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
    </motion.button>
  );
}
