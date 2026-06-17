export const PLANS = {
  FREE: {
    name: "Free",
    credits: 10,
    price: 0,
    features: ["10 generations/month", "3 content types", "Basic templates"],
  },
  PRO: {
    name: "Pro",
    credits: 200,
    price: 99000, // IDR per month (adjust for your market)
    stripePriceId: process.env.STRIPE_PRICE_PRO_MONTHLY!,
    features: ["200 generations/month", "All content types", "Priority AI", "History & favorites"],
  },
  TEAM: {
    name: "Team",
    credits: 1000,
    price: 299000,
    stripePriceId: process.env.STRIPE_PRICE_TEAM_MONTHLY!,
    features: ["1000 generations/month", "Everything in Pro", "5 workspace members", "Admin dashboard"],
  },
} as const;

export function getPlanCredits(plan: "FREE" | "PRO" | "TEAM"): number {
  return PLANS[plan].credits;
}

export function canGenerate(user: { credits: number; plan: string }): boolean {
  return user.credits > 0;
}
