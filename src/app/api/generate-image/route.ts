// src/app/api/generate-image/route.ts

import { NextRequest, NextResponse } from "next/server";

const MODEL_ID = "black-forest-labs/FLUX.1-dev";
const MAX_PROMPT_LENGTH = 4000;

const REQUEST_TIMEOUT = 60000;

const HUGGINGFACE_API_URL = `https://router.huggingface.co/hf-inference/models/${MODEL_ID}`;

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
    const apiKey = process.env.HUGGINGFACE_API_KEY;

    if (!apiKey) {
      return errorResponse(
        "Image generation service is currently unavailable.",
        503,
      );
    }

    const body: Partial<GenerateImageRequest> = await request.json();

    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";

    if (!prompt) {
      return errorResponse("Prompt is required.", 400);
    }
    if (prompt.length > MAX_PROMPT_LENGTH) {
      return errorResponse("Prompt exceeds the maximum allowed length.", 400);
    }
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT);

    let response: Response;

    try {
      response = await fetch(HUGGINGFACE_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          options: {
            wait_for_model: true,
          },
        }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    const imageBuffer = await response.arrayBuffer();

    return new NextResponse(imageBuffer, {
      status: 200,
      headers: {
        "Content-Type": response.headers.get("content-type") ?? "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[generate-image]", error);
    if (error instanceof DOMException && error.name === "AbortError") {
      return errorResponse("Image generation request timed out.", 504);
    }
    return errorResponse(
      error instanceof Error ? error.message : "Failed to generate image.",
      500,
    );
  }
}
