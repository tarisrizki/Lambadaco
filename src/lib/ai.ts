import { createOpenAI } from "@ai-sdk/openai";

export const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const models = {
  default: openai("gpt-4o-mini"),  // cheaper for most generations
  advanced: openai("gpt-4o"),       // for complex long-form content (PRO+ only)
};

export function buildSystemPrompt(type: string, tone: string = "professional"): string {
  const toneInstructions: Record<string, string> = {
    professional: "Write in a professional, authoritative, and credible tone.",
    casual: "Write in a friendly, conversational, and approachable tone.",
    friendly: "Write in a warm, engaging, and personable tone.",
    persuasive: "Write in a compelling, benefit-focused, and persuasive tone.",
  };

  const base = `You are an expert marketing copywriter. ${toneInstructions[tone] || toneInstructions.professional} Always write in clean, well-structured prose. Do not add meta-commentary about your output. Just produce the content directly.`;

  const typeInstructions: Record<string, string> = {
    BLOG: `${base} Produce full blog posts with an engaging introduction, well-organized body with subheadings (using ##), practical insights, and a clear conclusion. Aim for 600-1000 words unless specified otherwise.`,
    EMAIL: `${base} Write compelling email copy with a strong subject line (prefix with "Subject: "), engaging opening line, clear body with one main message, and a specific call-to-action.`,
    CAPTION: `${base} Write concise, engaging social media captions. Include relevant emojis naturally. End with 3-5 targeted hashtags on a new line.`,
    PRODUCT: `${base} Write compelling product descriptions that highlight benefits over features, address customer pain points, and include a strong value proposition.`,
    CUSTOM: base,
  };

  return typeInstructions[type] || base;
}
