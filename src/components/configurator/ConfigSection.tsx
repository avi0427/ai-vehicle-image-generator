"use client";

import React, { memo, useCallback } from "react";
import { motion } from "framer-motion";

import { ConfigSection as ConfigSectionType } from "@/types";
import { OptionPill } from "@/components/ui/OptionPill";
import { SelectPanel } from "@/components/ui/SelectPanel";

interface ConfigSectionProps {
  section: ConfigSectionType;
  currentValue: string;
  onChange: (value: string) => void;
  index: number;
}

const ConfigSectionViewComponent = ({
  section,
  currentValue,
  onChange,
  index,
}: ConfigSectionProps) => {
  const handleOptionClick = useCallback(
    (value: string) => {
      onChange(value);
    },
    [onChange]
  );

  const renderOptionPills = (showColor = false) => (
    <div className="flex flex-wrap gap-2">
      {section.options.map((option) => (
        <OptionPill
          key={option.id}
          label={option.label}
          color={showColor ? option.color : undefined}
          selected={option.value === currentValue}
          onClick={() => handleOptionClick(option.value)}
        />
      ))}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: index * 0.03,
      }}
      className="mb-6"
    >
      <div className="mb-3">
        <h3 className="text-base font-semibold text-white">
          {section.title}
        </h3>

        <p className="text-sm text-white/40">
          {section.description}
        </p>
      </div>

      {section.type === "color" ? (
        renderOptionPills(true)
      ) : section.options.length > 6 ? (
        <SelectPanel
          label={`Select ${section.title}`}
          value={currentValue}
          options={section.options}
          onChange={onChange}
        />
      ) : (
        renderOptionPills()
      )}
    </motion.div>
  );
};

ConfigSectionViewComponent.displayName = "ConfigSectionView";

export const ConfigSectionView = memo(ConfigSectionViewComponent);