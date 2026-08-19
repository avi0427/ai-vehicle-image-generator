// src/app/api/generate-image/route.ts

import { NextRequest, NextResponse } from "next/server";
import { InferenceClient } from "@huggingface/inference";

const MODEL_ID = "black-forest-labs/FLUX.1-schnell";
const MAX_PROMPT_LENGTH = 4000;
const REQUEST_TIMEOUT = 60_000;

interface GenerateImageRequest {
  prompt: string;
  mode?: "advanced";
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
    // ----------------------------------------
    // 1. Check Hugging Face API key
    // ----------------------------------------

    const apiKey = process.env.HUGGINGFACE_API_KEY;

    if (!apiKey) {
      console.error(
        "[generate-image] HUGGINGFACE_API_KEY is not configured.",
      );

      return errorResponse(
        "HUGGINGFACE_API_KEY is not configured.",
        503,
      );
    }

    // ----------------------------------------
    // 2. Read request body
    // ----------------------------------------

    const body: Partial<GenerateImageRequest> =
      await request.json();

    const prompt =
      typeof body.prompt === "string"
        ? body.prompt.trim()
        : "";

    // ----------------------------------------
    // 3. Validate prompt
    // ----------------------------------------

    if (!prompt) {
      return errorResponse(
        "Prompt is required.",
        400,
      );
    }

    if (prompt.length > MAX_PROMPT_LENGTH) {
      return errorResponse(
        "Prompt exceeds maximum allowed length.",
        400,
      );
    }

    // ----------------------------------------
    // 4. Create Hugging Face client
    // ----------------------------------------

    const client = new InferenceClient(apiKey);

    // ----------------------------------------
    // 5. Generate image
    // ----------------------------------------

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT);

    let image: Blob;

    try {
      image = await client.textToImage(
        {
          model: MODEL_ID,
          inputs: prompt,
          provider: "fal-ai",
        },
        {
          signal: controller.signal,
        },
      );
    } finally {
      clearTimeout(timeout);
    }

    // ----------------------------------------
    // 6. Validate generated image
    // ----------------------------------------

    if (!image) {
      return errorResponse(
        "Hugging Face did not return an image.",
        500,
      );
    }

    // ----------------------------------------
    // 7. Convert Blob to ArrayBuffer
    // ----------------------------------------

    const imageBuffer = await image.arrayBuffer();

    // ----------------------------------------
    // 8. Return image to frontend
    // ----------------------------------------

    return new NextResponse(imageBuffer, {
      status: 200,
      headers: {
        "Content-Type":
          image.type || "image/png",

        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(
      "[generate-image]",
      error,
    );

    // ----------------------------------------
    // Timeout
    // ----------------------------------------

    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      return errorResponse(
        "Image generation request timed out.",
        504,
      );
    }

    // ----------------------------------------
    // Hugging Face / provider error
    // ----------------------------------------

    let errorMessage =
      "Failed to generate image.";

    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return errorResponse(
      errorMessage,
      500,
    );
  }
}