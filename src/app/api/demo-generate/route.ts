import { streamText } from "ai";
import { models, buildSystemPrompt } from "@/lib/ai";
import { NextRequest } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

// Use IP-based rate limiting for the demo endpoint
export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    
    // Limit to 3 requests per IP per hour
    const allowed = rateLimit(`demo_${ip}`, 3, 3600000);
    
    if (!allowed) {
      return new Response(JSON.stringify({ error: "Demo limit reached. Please create a free account to continue." }), { status: 429 });
    }

    const { messages } = await req.json();
    const prompt = messages[messages.length - 1].content;

    if (!prompt) {
      return new Response(JSON.stringify({ error: "Missing prompt" }), { status: 400 });
    }

    const systemPrompt = buildSystemPrompt("CUSTOM", "professional") + " NOTE: This is a demo. Limit your response to 50 words maximum. Be concise and impactful.";

    const result = streamText({
      model: models.default,
      system: systemPrompt,
      prompt: prompt,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Demo generation error:", error);
    return new Response(JSON.stringify({ error: "Generation failed" }), { status: 500 });
  }
}
