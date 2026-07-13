// src/lib/image-service.ts

import { VehiclePromptConfig } from "@/types";
import { buildVehiclePrompt } from "./prompt-service";
import {
  generateAdSlogan,
  generateAdStory,
  generatePosterCaption,
} from "./ad-service";

export type GenerateImageRequest = VehiclePromptConfig;

export interface GenerateImageResponse {
  success: boolean;
  imageUrl?: string;
  prompt?: string;
  ad?: {
    slogan: string;
    story: string;
    caption: string;
  };
  error?: string;
}

const DEFAULT_API_URL =
  process.env.NEXT_PUBLIC_IMAGE_API_URL ?? "/api/generate-image";

const REQUEST_TIMEOUT = 60_000;

/**
 * Calls the server image generation endpoint.
 * The endpoint returns the generated image as a binary stream.
 */
async function requestImage(
  prompt: string,
  mode?: "advanced"
): Promise<string> {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(DEFAULT_API_URL, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        ...(mode ? { mode } : {}),
      }),
    });

    if (!response.ok) {
      let message = "Image generation failed.";

      try {
        const error = await response.json();
        message = error.error ?? message;
      } catch {
        // Ignore JSON parsing errors.
      }

      throw new Error(message);
    }

    const blob = await response.blob();

    return URL.createObjectURL(blob);
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Standard Image Generation
 */
export async function generateImage(
  config: GenerateImageRequest
): Promise<GenerateImageResponse> {
  try {
    const prompt = buildVehiclePrompt(config);

    const imageUrl = await requestImage(prompt);

    return {
      success: true,
      imageUrl,
      prompt,
      ad: {
        slogan: generateAdSlogan(config),
        story: generateAdStory(config),
        caption: generatePosterCaption(config),
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Image generation failed.",
    };
  }
}

/**
 * Advanced Image Generation
 */
export async function generateAdvancedImage(
  config: GenerateImageRequest
): Promise<GenerateImageResponse> {
  try {
    const prompt = buildVehiclePrompt(config);

    const imageUrl = await requestImage(prompt, "advanced");

    return {
      success: true,
      imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Image generation failed.",
    };
  }
}