"use client";

import { LoadingOverlay } from "@/components/loading/LoadingOverlay";
import { ImageResult } from "@/components/result/ImageResult";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useConfigContext } from "@/context/ConfigContext";
import { useImageGeneration } from "@/hooks/useImageGeneration";
import { configSections } from "@/lib/config";
import { AnimatePresence, motion } from "framer-motion";
import { Car, ImageIcon, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ConfigSectionView } from "./ConfigSection";

const SECTION_GROUPS = {
  Exterior: [
    "vehicleType",
    "bodyColor",
    "bodyColorFinish",
    "wheelDesign",
    "wheelColor",
    "brakeCaliperColor",
    "bodyKit",
    "spoiler",
    "frontSplitter",
    "rearDiffuser",
    "roofStyle",
    "carbonParts",
    "windowTint",
    "headlights",
    "drlStyle",
  ],
  Performance: [
    "rideHeight",
    "suspension",
    "exhaustType",
    "engineType",
    "powerOutput",
  ],
  Interior: [
    "interiorColor",
    "interiorMaterial",
    "seats",
    "steeringWheel",
    "ambientLighting",
  ],
  Environment: [
    "environment",
    "location",
    "weather",
    "timeOfDay",
  ],
  Camera: [
    "cameraAngle",
    "lens",
    "renderingStyle",
  ],
} as const;

const CATEGORY_TABS = [
  {
    id: null,
    label: "All",
    icon: SlidersHorizontal,
  },
  {
    id: "Exterior",
    label: "Exterior",
    icon: Car,
  },
  {
    id: "Performance",
    label: "Performance",
    icon: ImageIcon,
  },
  {
    id: "Interior",
    label: "Interior",
    icon: Car,
  },
  {
    id: "Environment",
    label: "Environment",
    icon: ImageIcon,
  },
  {
    id: "Camera",
    label: "Camera",
    icon: ImageIcon,
  },
] as const;

function groupSections(sections: typeof configSections) {
  const groups: Record<string, typeof configSections> = {
    Exterior: [],
    Performance: [],
    Interior: [],
    Environment: [],
    Camera: [],
  };

  const sectionGroups = SECTION_GROUPS as Record<
    keyof typeof SECTION_GROUPS,
    readonly string[]
  >;

  sections.forEach((section) => {
    const key = section.key;

    if (sectionGroups.Exterior.includes(key)) {
      groups.Exterior.push(section);
    } else if (sectionGroups.Performance.includes(key)) {
      groups.Performance.push(section);
    } else if (sectionGroups.Interior.includes(key)) {
      groups.Interior.push(section);
    } else if (sectionGroups.Environment.includes(key)) {
      groups.Environment.push(section);
    } else if (sectionGroups.Camera.includes(key)) {
      groups.Camera.push(section);
    }
  });

  return groups;
}

export function ConfiguratorPanel() {
  const { config, updateConfig } = useConfigContext();
  const { generate, reset, status, imageUrl, generatedPrompt, error, progress, isGenerating } =
    useImageGeneration();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return configSections;
    const query = searchQuery.toLowerCase();
    return configSections.filter(
      (section) =>
        section.title.toLowerCase().includes(query) ||
        section.description.toLowerCase().includes(query) ||
        section.options.some((opt) => opt.label.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const groupedSections = useMemo(
  () => groupSections(configSections),
  []
);


  const visibleSections = activeSection
    ? groupedSections[activeSection as keyof typeof groupedSections] || []
    : filteredSections;

  return (
    <div className="min-h-screen bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-orange-500/5 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Vehicle Configurator
              </h1>
              <p className="text-white/50 mt-1">
                Customize every detail of your dream machine
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={reset}
                disabled={isGenerating}
              >
                Reset
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder="Search options..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-all"
            />
            {searchQuery && (
              <button
  aria-label="Clear search"
  onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORY_TABS.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.label}
                  onClick={() => setActiveSection(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    activeSection === cat.id
                      ? "bg-gradient-to-r from-red-600/30 to-orange-500/30 border border-red-500/50 text-white"
                      : "bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-8">
          {/* Configurator Panel */}
          <div className="lg:col-span-3">
            <GlassCard className="p-6 md:p-8 max-h-[calc(100vh-280px)] overflow-y-auto">
              <AnimatePresence mode="wait">
                {visibleSections.length > 0 ? (
                  <motion.div
                    key={activeSection || "all"}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {visibleSections.map((section, idx) => (
                      <ConfigSectionView
                        key={section.id}
                        section={section}
                        currentValue={config[section.key] as string}
                        onChange={(value) => updateConfig(section.key, value)}
                        index={idx}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <Search className="w-12 h-12 text-white/20 mx-auto mb-4" />
                    <p className="text-white/50 text-lg">
                      No options found for &quot;{searchQuery}&quot;
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>

          {/* Preview / Generate Panel */}
          <div className="lg:col-span-2">
            <div className="sticky top-8 space-y-6">
              {/* Generation Controls */}
              <GlassCard className="p-6" glow>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Generate Image
                </h3>
                <p className="text-sm text-white/50 mb-6">
                  AI will transform your configuration into a cinematic render
                </p>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={generate}
                  disabled={isGenerating}
                  loading={isGenerating}
                  icon={ImageIcon}
                >
                  {isGenerating ? "Generating..." : "Create Image"}
                </Button>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 rounded-xl bg-red-600/10 border border-red-500/30"
                  >
                    <p className="text-red-400 text-sm">{error}</p>
                  </motion.div>
                )}
              </GlassCard>

              {/* Config Summary */}
              <GlassCard className="p-6">
                <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                  Current Configuration
                </h4>
                <div className="space-y-2">
                  <SummaryRow label="Vehicle" value={config.vehicleType} />
                  <SummaryRow
                    label="Color"
                    value={`${config.bodyColor} ${config.bodyColorFinish}`}
                  />
                  <SummaryRow label="Wheels" value={config.wheelDesign} />
                  <SummaryRow label="Engine" value={config.engineType} />
                  <SummaryRow label="Power" value={config.powerOutput} />
                  <SummaryRow label="Environment" value={config.environment} />
                </div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        <AnimatePresence>
          {isGenerating && (
            <LoadingOverlay
              status={status}
              progress={progress}
              onCancel={reset}
            />
          )}
        </AnimatePresence>

        {/* Image Result */}
        {status === "complete" && imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <ImageResult
              imageUrl={imageUrl}
              prompt={generatedPrompt}
              onGenerateAgain={generate}
              onEditConfig={reset}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-1">
      <span className="text-sm text-white/40">{label}</span>
      <span className="text-sm text-white/80 font-medium">{value}</span>
    </div>
  );
}
