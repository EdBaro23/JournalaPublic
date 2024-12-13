import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import OpenAI from "openai";

// Initialize Prisma and OpenAI
const prisma = new PrismaClient();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: Request) {
  try {
    // Parse request body
    const body = await req.json();
    const { prompt } = body;

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Call OpenAI API
    const gptResponse = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    });

    const gptText: string = gptResponse.choices[0]?.message?.content?.trim() || "";

    // Save the response to the database
    const savedResponse = await prisma.response.create({
      data: {
        prompt,
        response: gptText,
      },
    });

    // Return success response
    return NextResponse.json({
      success: true,
      data: savedResponse,
    });
  } catch (error) {
    console.error("Error:", error);

    return NextResponse.json(
      { success: false, error: "Something went wrong while processing the request." },
      { status: 500 }
    );
  }
}
