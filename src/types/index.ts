export type Plan = "free" | "pro" | "team";
export type ContentType = "blog" | "email" | "caption" | "product";

export interface UserCredits {
  used: number;
  total: number;
  plan: Plan;
}
