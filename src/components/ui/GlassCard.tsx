"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className = "", hover = false, glow = false }: GlassCardProps) {
  return (
    <motion.div
      className={`relative rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl ${
        glow ? "shadow-red-500/5" : ""
      } ${className}`}
      whileHover={hover ? { y: -2, borderColor: "rgba(255,255,255,0.2)" } : {}}
      transition={{ duration: 0.2 }}
    >
      {glow && (
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-red-500/10 via-transparent to-orange-500/10 blur-xl" />
      )}
      {children}
    </motion.div>
  );
}
