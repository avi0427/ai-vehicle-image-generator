"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  VehicleConfig,
  GenerationStatus,
} from "@/types";

import { defaultConfig } from "@/lib/config";

interface ConfigContextType {
  config: VehicleConfig;

  updateConfig: (key: keyof VehicleConfig, value: string) => void;
  updateConfigs: (values: Partial<VehicleConfig>) => void;
  resetConfig: () => void;

  status: GenerationStatus;
  setStatus: (status: GenerationStatus) => void;

  imageUrl: string | null;
  setImageUrl: (url: string | null) => void;

  generatedPrompt: string | null;
  setGeneratedPrompt: (prompt: string | null) => void;

  error: string | null;
  setError: (error: string | null) => void;

  progress: number;
  setProgress: (progress: number) => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(
  undefined
);

interface ConfigProviderProps {
  children: ReactNode;
}

const createDefaultConfig = (): VehicleConfig => structuredClone(defaultConfig);

export function ConfigProvider({
  children,
}: ConfigProviderProps) {
  const [config, setConfig] =
    useState<VehicleConfig>(createDefaultConfig);

  const [status, setStatus] =
    useState<GenerationStatus>("idle");

  const [imageUrl, setImageUrl] =
    useState<string | null>(null);

  const [generatedPrompt, setGeneratedPrompt] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const [progress, setProgress] =
    useState(0);

  const updateConfig = useCallback(
    (key: keyof VehicleConfig, value: string) => {
      setConfig((previous) => ({
        ...previous,
        [key]: value,
      }));
    },
    []
  );

  const updateConfigs = useCallback(
    (values: Partial<VehicleConfig>) => {
      setConfig((previous) => ({
        ...previous,
        ...values,
      }));
    },
    []
  );

  const resetConfig = useCallback(() => {
    setConfig(createDefaultConfig());

    setStatus("idle");
    setImageUrl(null);
    setGeneratedPrompt(null);
    setError(null);
    setProgress(0);
  }, []);

  const value = useMemo<ConfigContextType>(
    () => ({
      config,

      updateConfig,
      updateConfigs,
      resetConfig,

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
    }),
    [
      config,

      updateConfig,
      updateConfigs,
      resetConfig,

      status,

      imageUrl,

      generatedPrompt,

      error,

      progress,
    ]
  );

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfigContext(): ConfigContextType {
  const context = useContext(ConfigContext);

  if (!context) {
    throw new Error(
      "useConfigContext must be used within ConfigProvider."
    );
  }

  return context;
}