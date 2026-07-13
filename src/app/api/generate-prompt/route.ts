// src/app/api/generate-prompt/route.ts

import { NextRequest, NextResponse } from "next/server";
import { generateOptimizedPrompt } from "@/lib/prompt-service";
import { VehiclePromptConfig } from "@/types";

interface GeneratePromptRequest {
  config: VehiclePromptConfig;
}

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

function errorResponse(message: string, status: number) {
  return NextResponse.json<ApiResponse>(
    {
      success: false,
      error: message,
    },
    { status },
  );
}

export async function POST(request: NextRequest) {
  try {
    let body: Partial<GeneratePromptRequest>;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON payload.", 400);
    }

    if (!body.config) {
      return errorResponse("No configuration provided.", 400);
    }

    const { config } = body;

    if (
      typeof config.brand !== "string" ||
      typeof config.model !== "string" ||
      typeof config.vehicleType !== "string"
    ) {
      return errorResponse("Invalid vehicle configuration.", 400);
    }

    if (!process.env.GEMINI_API_KEY) {
      return errorResponse(
        "Prompt generation service is currently unavailable.",
        503,
      );
    }

    const prompt = await generateOptimizedPrompt(config);

    return NextResponse.json<ApiResponse<{ prompt: string }>>({
      success: true,
      data: {
        prompt,
      },
    });
  } catch (error) {
    console.error("[generate-prompt]", error);

    const message =
      error instanceof Error ? error.message : "Failed to generate prompt.";

    if (/api.?key/i.test(message)) {
      return errorResponse("Invalid or missing Gemini API key.", 401);
    }

    if (/quota|429|rate.?limit|resource.?exhausted/i.test(message)) {
      return errorResponse(
        "Gemini API rate limit exceeded. Please try again later.",
        429,
      );
    }

    return errorResponse("Failed to generate prompt.", 500);
  }
}
