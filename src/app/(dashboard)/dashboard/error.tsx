"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)] gap-4 p-8 text-center">
      <div className="bg-destructive/10 p-4 rounded-full">
        <AlertCircle className="h-10 w-10 text-destructive" />
      </div>
      <h2 className="text-xl font-bold tracking-tight">Failed to load dashboard data</h2>
      <p className="text-muted-foreground max-w-sm">
        There was an error loading this section of the dashboard. Please try again.
      </p>
      <Button onClick={() => reset()} className="mt-2" variant="outline">
        Try again
      </Button>
    </div>
  );
}
