import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import OpenAI from "openai";
import { cookies } from "next/headers";
import { verifyToken } from "../auth/jwt";

// Initialize Prisma and OpenAI
const prisma = new PrismaClient();

// Check for OpenAI API key at startup
if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY environment variable is required but not set");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    // Authentication check
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Unauthorized - Please login" },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await req.json();
    const { prompt } = body;

    // Input validation
    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required" },
        { status: 400 }
      );
    }

    if (typeof prompt !== "string") {
      return NextResponse.json(
        { success: false, error: "Prompt must be a string" },
        { status: 400 }
      );
    }

    // Limit prompt length to prevent abuse
    if (prompt.length > 5000) {
      return NextResponse.json(
        { success: false, error: "Prompt must be less than 5000 characters" },
        { status: 400 }
      );
    }

    const sanitizedPrompt = prompt.trim();

    // Call OpenAI API
    const gptResponse = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: sanitizedPrompt }],
      max_tokens: 1000, // Limit response tokens to prevent excessive API usage
    });

    const gptText: string = gptResponse.choices[0]?.message?.content?.trim() || "";

    // Save the response to the database
    const savedResponse = await prisma.response.create({
      data: {
        prompt: sanitizedPrompt,
        response: gptText,
      },
    });

    // Return success response
    return NextResponse.json({
      success: true,
      data: {
        id: savedResponse.id,
        prompt: savedResponse.prompt,
        response: savedResponse.response,
        createdAt: savedResponse.createdAt,
      },
    });
  } catch (error) {
    // Log error securely (without sensitive data) only in development
    if (process.env.NODE_ENV === 'development') {
      console.error("GPT API Error:", error instanceof Error ? error.message : 'Unknown error');
    }

    // Handle OpenAI specific errors
    if (error && typeof error === 'object' && 'status' in error) {
      const apiError = error as { status?: number };
      if (apiError.status === 429) {
        return NextResponse.json(
          { success: false, error: "Rate limit exceeded. Please try again later." },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { success: false, error: "Something went wrong while processing the request." },
      { status: 500 }
    );
  }
}
