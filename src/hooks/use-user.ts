"use client";

import { useSession } from "next-auth/react";

export function useUser() {
  const { data: session, status } = useSession();
  
  return {
    user: session?.user,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    isPro: session?.user.plan === "PRO" || session?.user.plan === "TEAM",
    isTeam: session?.user.plan === "TEAM",
    isAdmin: session?.user.role === "ADMIN",
    credits: session?.user.credits ?? 0,
  };
}
