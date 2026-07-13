// src/lib/prompt-service.ts

import { VehiclePromptConfig } from "@/types";

export interface SceneConfig {
  scene: string;
  lighting: string;
  angle: string;
}

const DEFAULT_EMOTION = "standard cinematic";
const DEFAULT_WEATHER = "clear";
const DEFAULT_CAMPAIGN = "standard automotive advertisement";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

function normalize(value?: string): string {
  return value?.trim().toLowerCase() ?? "";
}

/**
 * AI Director
 */
export function getAIDirectorStyle(
  config: VehiclePromptConfig
): SceneConfig {
  const brand = normalize(config.brand);
  const vehicleType = normalize(config.vehicleType);
  const emotion = normalize(config.emotion);
  const weather = normalize(config.weather);

  // Weather overrides
  switch (weather) {
    case "rain":
      return {
        scene:
          "night city street with heavy rain and glowing reflections on asphalt",
        lighting: "dark moody cinematic lighting with neon reflections",
        angle: "low-angle slow motion drifting shot",
      };

    case "fog":
      return {
        scene: "fog-covered mountain road with atmospheric depth",
        lighting: "soft diffused cinematic haze lighting",
        angle: "wide mysterious cinematic tracking shot",
      };

    case "snow":
      return {
        scene: "snow-covered alpine road with cold atmosphere",
        lighting: "cool blue natural lighting with soft diffusion",
        angle: "slow cinematic hero shot from low angle",
      };
  }

  // Aggressive
  if (
    emotion === "aggressive" ||
    brand.includes("lamborghini") ||
    brand.includes("ferrari") ||
    vehicleType.includes("supercar") ||
    vehicleType.includes("hypercar")
  ) {
    return {
      scene: "futuristic neon cyberpunk city with wet reflective streets",
      lighting: "high contrast neon lighting with dramatic reflections",
      angle: "low-angle high-speed drifting cinematic shot",
    };
  }

  // Luxury
  if (
    emotion === "luxury" ||
    brand.includes("rolls") ||
    brand.includes("bentley")
  ) {
    return {
      scene: "luxury palace entrance with golden architecture",
      lighting: "warm golden hour cinematic glow",
      angle: "slow elegant front hero shot",
    };
  }

  // Futuristic
  if (emotion === "futuristic" || brand.includes("tesla")) {
    return {
      scene: "minimal white futuristic floating environment",
      lighting: "clean soft ambient holographic lighting",
      angle: "centered symmetrical floating hero shot",
    };
  }

  // SUV
  if (
    vehicleType.includes("suv") ||
    vehicleType.includes("offroad") ||
    vehicleType.includes("4x4")
  ) {
    return {
      scene: "rugged mountain terrain with dust and rocks",
      lighting: "golden hour sunlight with natural shadows",
      angle: "drone wide cinematic adventure shot",
    };
  }

  // Campaign
  if (config.campaign?.trim()) {
    return {
      scene: `${config.campaign.trim()} cinematic automotive commercial set`,
      lighting: "professional studio-grade advertisement lighting",
      angle: "premium commercial hero shot",
    };
  }

  // Default
  return {
    scene: "professional automotive studio with reflective black floor",
    lighting: "balanced cinematic studio lighting with soft reflections",
    angle: "low-angle wide luxury hero shot",
  };
}

/**
 * Build Base Prompt
 */
export function buildVehiclePrompt(
  config: VehiclePromptConfig
): string {
  const director = getAIDirectorStyle(config);

  return `
Brand: ${config.brand}
Model: ${config.model}
Vehicle Type: ${config.vehicleType}
Paint: ${config.bodyColor}

Emotion: ${config.emotion ?? DEFAULT_EMOTION}
Weather: ${config.weather ?? DEFAULT_WEATHER}
Campaign: ${config.campaign ?? DEFAULT_CAMPAIGN}

Scene: ${director.scene}
Lighting: ${director.lighting}
Camera Angle: ${director.angle}

Style:
Ultra realistic automotive photography,
8K hyper-detailed render,
cinematic composition,
professional luxury car advertisement,
shallow depth of field,
glossy reflections,
dramatic framing,
high-end commercial quality,
photorealistic rendering.
`.trim();
}

/**
 * Advanced Prompt
 */
export function buildAdvancedVehiclePrompt(
  config: VehiclePromptConfig
): string {
  return `${buildVehiclePrompt(config)}

Additional Enhancements:
- Ultra photorealistic rendering
- Global illumination lighting
- Ray-traced reflections
- Cinematic depth of field
- Professional automotive marketing quality`.trim();
}

/**
 * AI Prompt Optimization
 */
export async function generateOptimizedPrompt(
  config: VehiclePromptConfig
): Promise<string> {
  const basePrompt = buildVehiclePrompt(config);

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return basePrompt;
  }

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `
You are an award-winning automotive commercial director.

Rewrite the following prompt into a premium cinematic AI image prompt.

Requirements:
- Preserve all vehicle details.
- Improve cinematic composition.
- Improve realism.
- Add premium lighting.
- Return only the prompt.

Prompt:

${basePrompt}
                `.trim(),
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();

    return (
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ??
      basePrompt
    );
  } catch {
    return basePrompt;
  }
}