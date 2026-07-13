"use client";

import { useCallback, useRef } from "react";

import { generateImage as generateVehicleImage } from "@/lib/image-service";
import { useConfigContext } from "@/context/ConfigContext";

export function useImageGeneration() {
  const {
    config,

    status,
    setStatus,

    imageUrl,
    setImageUrl,

    generatedPrompt,
    setGeneratedPrompt,

    error,
    setError,

    progress,
    setProgress,

    resetConfig,
  } = useConfigContext();

  const isGeneratingRef = useRef(false);

  const generate = useCallback(async () => {
    if (isGeneratingRef.current) {
      return null;
    }

    isGeneratingRef.current = true;

    try {
      setError(null);
      setImageUrl(null);
      setGeneratedPrompt(null);

      setProgress(5);
      setStatus("creating_prompt");

      await new Promise((resolve) => setTimeout(resolve, 300));

      setProgress(20);
      setStatus("optimizing");

      await new Promise((resolve) => setTimeout(resolve, 300));

      setProgress(40);
      setStatus("generating_image");

      const response = await generateVehicleImage(config);

      if (!response.success || !response.imageUrl) {
        throw new Error(
          response.error ?? "Image generation failed."
        );
      }

      setImageUrl(response.imageUrl);

      setGeneratedPrompt(response.prompt ?? "Generated successfully");

      setProgress(100);

      setStatus("complete");

      return response;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong.";

      setError(message);

      setStatus("error");

      setProgress(0);

      return null;
    } finally {
      isGeneratingRef.current = false;
    }
  }, [
    config,
    setError,
    setGeneratedPrompt,
    setImageUrl,
    setProgress,
    setStatus,
  ]);

  const reset = useCallback(() => {
    isGeneratingRef.current = false;
    resetConfig();
  }, [resetConfig]);

  const isGenerating =
    status !== "idle" &&
    status !== "complete" &&
    status !== "error";

  return {
    generate,

    reset,

    config,

    status,

    progress,

    imageUrl,

    generatedPrompt,

    error,

    isGenerating,
  };
}