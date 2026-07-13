// src/lib/ad-service.ts

import { VehiclePromptConfig } from "@/types";

/**
 * ============================================================================
 * AI Advertisement Service
 * ----------------------------------------------------------------------------
 * Responsible for generating:
 *  - Marketing slogans
 *  - Commercial stories
 *  - Poster captions
 *
 * This service is deterministic and contains no API calls.
 * ============================================================================
 */

const DEFAULT_SLOGAN = "Drive beyond imagination.";
const DEFAULT_CAPTION_SUFFIX = "Engineering Emotion.";

/**
 * Safely normalize user input.
 */
function normalize(value?: string): string {
  return value?.trim().toLowerCase() ?? "";
}

/**
 * Generates a marketing slogan based on the selected vehicle configuration.
 */
export function generateAdSlogan(
  config: VehiclePromptConfig
): string {
  const brand = normalize(config.brand);
  const emotion = normalize(config.emotion);

  if (emotion === "aggressive") {
    return "Born to dominate every road.";
  }

  if (emotion === "luxury") {
    return "Luxury without compromise.";
  }

  if (brand.includes("ferrari")) {
    return "Unleash the power of passion.";
  }

  if (brand.includes("lamborghini")) {
    return "Designed to break reality.";
  }

  if (brand.includes("tesla")) {
    return "Future is already here.";
  }

  return DEFAULT_SLOGAN;
}

/**
 * Generates a short commercial-style story.
 */
export function generateAdStory(
  config: VehiclePromptConfig
): string {
  const emotion = normalize(config.emotion);
  const weather = normalize(config.weather);

  if (weather === "rain") {
    return `A ${config.brand} ${config.model} cuts through neon-lit rain-soaked streets, reflecting city lights as it dominates the night.`;
  }

  if (emotion === "aggressive") {
    return `A high-performance ${config.brand} ${config.model} explodes onto the road with unstoppable force, leaving nothing behind but speed.`;
  }

  if (emotion === "luxury") {
    return `A ${config.brand} ${config.model} glides silently through a world of elegance, where every detail defines perfection.`;
  }

  return `A cinematic journey of the ${config.brand} ${config.model}, redefining automotive excellence.`;
}

/**
 * Generates a poster caption suitable for banners and social media.
 */
export function generatePosterCaption(
  config: VehiclePromptConfig
): string {
  const campaign = config.campaign?.trim();

  if (campaign) {
    return `${config.brand} ${config.model} — ${campaign}`;
  }

  return `${config.brand} ${config.model} — ${DEFAULT_CAPTION_SUFFIX}`;
}