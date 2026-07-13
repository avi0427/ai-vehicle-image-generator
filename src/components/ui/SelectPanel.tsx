"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ConfigOption } from "@/types";

interface SelectPanelProps {
  label: string;
  value: string;
  options: ConfigOption[];
  onChange: (value: string) => void;
}

export function SelectPanel({ label, value, options, onChange }: SelectPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          {selectedOption?.color && (
            <span
              className="w-3 h-3 rounded-full border border-white/20"
              style={{ backgroundColor: selectedOption.color }}
            />
          )}
          <span className={selectedOption ? "text-white" : "text-white/40"}>
            {selectedOption?.label || label}
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-4 h-4 text-white/50" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-150 ${
                  option.value === value
                    ? "bg-red-600/20 text-red-300"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {option.color && (
                  <span
                    className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0"
                    style={{ backgroundColor: option.color }}
                  />
                )}
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
