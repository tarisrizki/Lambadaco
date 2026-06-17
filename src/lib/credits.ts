import { db } from "@/lib/db";

// Deduct credits after a generation (call this AFTER successful AI generation)
export async function deductCredits(userId: string, tokensUsed: number): Promise<boolean> {
  const creditsToDeduct = 1; // 1 credit per generation regardless of tokens
  const user = await db.user.findUnique({ where: { id: userId }, select: { credits: true } });
  if (!user || user.credits < creditsToDeduct) return false;
  await db.user.update({
    where: { id: userId },
    data: { credits: { decrement: creditsToDeduct } },
  });
  return true;
}

// Check if user has enough credits before generating
export async function hasCredits(userId: string): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: userId }, select: { credits: true } });
  return (user?.credits ?? 0) > 0;
}

// Get user's credit info
export async function getCreditInfo(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { credits: true, totalCredits: true, plan: true },
  });
  return user;
}

// Reset credits at start of billing period (called by Stripe webhook on renewal)
export async function resetCredits(userId: string, plan: "FREE" | "PRO" | "TEAM") {
  const { PLANS } = await import("@/lib/plans");
  const total = PLANS[plan].credits;
  await db.user.update({
    where: { id: userId },
    data: { credits: total, totalCredits: total },
  });
}
