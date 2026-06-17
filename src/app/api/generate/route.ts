import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { streamText } from "ai";
import { models, buildSystemPrompt } from "@/lib/ai";
import { hasCredits, deductCredits } from "@/lib/credits";
import { rateLimit } from "@/lib/rate-limit";
import { NextRequest } from "next/server";

export const maxDuration = 60; // Allow up to 60 seconds for streaming

export async function POST(req: NextRequest) {
  try {
    // 1. Auth check
    const session = await auth();
    if (!session?.user?.id) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    // 2. Rate limit check
    const allowed = rateLimit(session.user.id, 20, 60000); // 20 requests per minute
    if (!allowed) {
      return new Response(JSON.stringify({ error: "Too many requests. Wait a moment." }), { status: 429 });
    }

    // 3. Parse request body
    const { type, prompt, tone, model: requestedModel } = await req.json();
    if (!type || !prompt) {
      return new Response(JSON.stringify({ error: "Missing type or prompt" }), { status: 400 });
    }
    if (prompt.length > 2000) {
      return new Response(JSON.stringify({ error: "Prompt too long (max 2000 chars)" }), { status: 400 });
    }

    // 4. Credit check
    const creditOk = await hasCredits(session.user.id);
    if (!creditOk) {
      return new Response(JSON.stringify({ error: "Insufficient credits", code: "NO_CREDITS" }), { status: 402 });
    }

    // 5. Model selection (advanced model for PRO+ users only)
    const isPro = session.user.plan === "PRO" || session.user.plan === "TEAM";
    const selectedModel = (requestedModel === "advanced" && isPro) ? models.advanced : models.default;

    // 6. Stream AI response
    const result = streamText({
      model: selectedModel,
      system: buildSystemPrompt(type.toUpperCase(), tone),
      prompt: prompt,
      temperature: 0.7,
      onFinish: async ({ text, usage }) => {
        // Save to database and deduct credit ONLY after successful generation
        await Promise.all([
          db.generation.create({
            data: {
              userId: session.user.id,
              type: type.toUpperCase() as any,
              prompt,
              output: text,
              tokensUsed: usage.totalTokens,
            },
          }),
          deductCredits(session.user.id, usage.totalTokens || 0),
        ]);
      },
    });

    // 7. Return streaming response
    return result.toTextStreamResponse();

  } catch (error) {
    console.error("[GENERATE_POST]", error);
    return new Response(JSON.stringify({ error: "Generation failed. Please try again." }), { status: 500 });
  }
}
