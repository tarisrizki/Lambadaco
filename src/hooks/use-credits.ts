"use client";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useCredits() {
  const { data, error, isLoading, mutate } = useSWR("/api/usage", fetcher, { 
    refreshInterval: 10000 
  });
  
  return {
    credits: data?.credits ?? 0,
    totalCredits: data?.totalCredits ?? 0,
    plan: data?.plan ?? "FREE",
    generationsThisMonth: data?.generationsThisMonth ?? 0,
    isLoading,
    isError: error,
    percentage: data && data.totalCredits > 0 ? Math.round((data.credits / data.totalCredits) * 100) : 0,
    refresh: mutate,
  };
}
