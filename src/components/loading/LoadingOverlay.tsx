"use client";

import React, { memo, useMemo } from "react";
import { motion } from "framer-motion";
import {
  X,
  Sparkles,
  Brain,
  ImageIcon,
  CheckCircle2,
} from "lucide-react";

import { GenerationStatus } from "@/types";

interface LoadingOverlayProps {
  status: GenerationStatus;
  progress: number;
  onCancel: () => void;
}

const STATUS_MESSAGES: Record<
  GenerationStatus,
  {
    label: string;
    icon: typeof Sparkles;
  }
> = {
  idle: {
    label: "Ready",
    icon: Sparkles,
  },
  creating_prompt: {
    label: "Creating Prompt...",
    icon: Sparkles,
  },
  optimizing: {
    label: "Talking to AI...",
    icon: Brain,
  },
  generating_image: {
    label: "Rendering Image...",
    icon: ImageIcon,
  },
  almost_done: {
    label: "Almost Done...",
    icon: CheckCircle2,
  },
  complete: {
    label: "Complete!",
    icon: CheckCircle2,
  },
  error: {
    label: "Error",
    icon: X,
  },
};

const PROGRESS_STEPS = [
  "creating_prompt",
  "optimizing",
  "generating_image",
  "almost_done",
] as const;

const LoadingOverlayComponent = ({
  status,
  progress,
  onCancel,
}: LoadingOverlayProps) => {
  const current = STATUS_MESSAGES[status];
  const Icon = current.icon;

  const currentStepIndex = useMemo(() => {
  switch (status) {
    case "creating_prompt":
      return 0;
    case "optimizing":
      return 1;
    case "generating_image":
      return 2;
    case "almost_done":
      return 3;
    default:
      return -1;
  }
}, [status]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative mx-4 w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900/90 p-8 md:p-12"
      >
        <button
  aria-label="Cancel image generation"
  onClick={onCancel}
  className="absolute right-4 top-4 text-white/30 transition-colors hover:text-white/60"
>
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-red-500/30 bg-gradient-to-br from-red-600/30 to-orange-500/30"
          >
            <Icon className="h-8 w-8 text-red-400" />
          </motion.div>

          <h3 className="mb-2 text-xl font-semibold text-white">
            {current.label}
          </h3>

          <p className="mb-8 text-sm text-white/50">
            AI is crafting your vehicle visualization
          </p>

          <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500"
              initial={{ width: "0%" }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
            />
          </div>

          <p className="text-xs text-white/30">
            {progress}%
          </p>

          <div className="mt-8 space-y-3">
            {PROGRESS_STEPS.map((step, index) => {
              const stepInfo = STATUS_MESSAGES[step];
              const StepIcon = stepInfo.icon;

              const isActive = step === status;
              const isDone =
                status === "complete" || index < currentStepIndex;

              return (
                <div
                  key={step}
                  className={`flex items-center gap-3 text-sm ${
                    isActive
                      ? "text-red-400"
                      : isDone
                      ? "text-green-400"
                      : "text-white/30"
                  }`}
                >
                  <StepIcon className="h-4 w-4 flex-shrink-0" />

                  <span>{stepInfo.label}</span>

                  {isActive && (
                    <motion.div
                      animate={{
                        opacity: [1, 0.3, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                      className="ml-auto"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-current" />
                    </motion.div>
                  )}

                  {isDone && (
                    <CheckCircle2 className="ml-auto h-4 w-4" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

LoadingOverlayComponent.displayName = "LoadingOverlay";

export const LoadingOverlay = memo(LoadingOverlayComponent);