"use client";

import React, { memo, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Expand,
  RefreshCw,
  Edit3,
  Share2,
  Check,
} from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

interface ImageResultProps {
  imageUrl: string;
  prompt: string | null;
  onGenerateAgain: () => void;
  onEditConfig: () => void;
}

const ImageResultComponent = ({
  imageUrl,
  prompt,
  onGenerateAgain,
  onEditConfig,
}: ImageResultProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  const openFullscreen = useCallback(() => {
    setIsFullscreen(true);
  }, []);

  const closeFullscreen = useCallback(() => {
    setIsFullscreen(false);
  }, []);

  const handleDownload = useCallback(async () => {
    try {
      const response = await fetch(imageUrl);

      if (!response.ok) {
        throw new Error("Failed to download image.");
      }

      const blob = await response.blob();

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `dream-vehicle-${Date.now()}.png`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      URL.revokeObjectURL(url);
    } catch {
      window.open(imageUrl, "_blank", "noopener,noreferrer");
    }
  }, [imageUrl]);

  const handleCopyPrompt = useCallback(async () => {
    if (!prompt) return;

    try {
      await navigator.clipboard.writeText(prompt);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Clipboard unavailable
    }
  }, [prompt]);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My AI Generated Vehicle",
          text: prompt || "Check out this AI generated vehicle!",
        });

        return;
      } catch {
        // User cancelled
      }
    }

    handleCopyPrompt();
  }, [prompt, handleCopyPrompt]);

  return (
    <>
      <GlassCard className="overflow-hidden" glow>
        <div className="border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Your Creation</h2>

              <p className="mt-1 text-sm text-white/50">
                AI-generated vehicle visualization
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                icon={Download}
                onClick={handleDownload}
              >
                Download
              </Button>

              <Button
                aria-label="Expand image"
                variant="secondary"
                size="sm"
                icon={Expand}
                onClick={openFullscreen}
              />

              <Button
                aria-label="Share image"
                variant="secondary"
                size="sm"
                icon={Share2}
                onClick={handleShare}
              />
            </div>
          </div>
        </div>

        <div className="relative aspect-[16/10] bg-black/50">
          <Image
            src={imageUrl}
            alt="AI Generated Vehicle"
            fill
            priority
            unoptimized
            className="object-contain"
          />
        </div>

        <div className="flex flex-wrap gap-3 p-6">
          <Button
            variant="primary"
            size="md"
            icon={RefreshCw}
            onClick={onGenerateAgain}
          >
            Generate Again
          </Button>

          <Button
            variant="secondary"
            size="md"
            icon={Edit3}
            onClick={onEditConfig}
          >
            Edit Configuration
          </Button>

          {prompt && (
            <Button
              variant="ghost"
              size="md"
              icon={copied ? Check : Share2}
              onClick={handleCopyPrompt}
            >
              {copied ? "Copied!" : "Copy Prompt"}
            </Button>
          )}
        </div>
      </GlassCard>

      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeFullscreen}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          >
            <button
              aria-label="Close fullscreen preview"
              onClick={closeFullscreen}
              className="absolute right-4 top-4 z-10 text-white/50 transition-colors hover:text-white"
            >
              <Expand className="h-8 w-8 rotate-45" />
            </button>

            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
              src={imageUrl}
              alt="AI Generated Vehicle Fullscreen"
              className="max-h-full max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

ImageResultComponent.displayName = "ImageResult";

export const ImageResult = memo(ImageResultComponent);
