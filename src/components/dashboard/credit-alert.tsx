"use client";

import { useCredits } from "@/hooks/use-credits";
import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export function CreditAlert() {
  const { credits, totalCredits, percentage, isLoading, isError } = useCredits();
  const [isDismissed, setIsDismissed] = useState(true); // Default hidden

  useEffect(() => {
    // Only show if not previously dismissed
    const dismissed = localStorage.getItem("credit-alert-dismissed") === "true";
    setIsDismissed(dismissed);
  }, []);

  const handleDismiss = () => {
    localStorage.setItem("credit-alert-dismissed", "true");
    setIsDismissed(true);
  };

  // Show if loaded, no error, < 20% credits, and not dismissed
  if (isLoading || isError || isDismissed || percentage >= 20 || totalCredits === 0) {
    return null;
  }

  return (
    <div className="bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-900 px-4 py-3 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div className="flex items-center">
        <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-500 mr-3" aria-hidden="true" />
        <p className="text-sm font-medium text-amber-800 dark:text-amber-400">
          ⚠️ You have {credits} credits remaining. Upgrade to Pro for 200 credits/month.
        </p>
      </div>
      <div className="mt-3 flex items-center gap-3 sm:ml-4 sm:mt-0">
        <Button asChild size="sm" variant="outline" className="bg-white hover:bg-amber-50 border-amber-300 text-amber-800 dark:bg-transparent dark:text-amber-400 dark:border-amber-700 dark:hover:bg-amber-900/50">
          <Link href="/billing">Upgrade now</Link>
        </Button>
        <button
          type="button"
          onClick={handleDismiss}
          className="-m-1.5 flex p-1.5 rounded-md hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors"
        >
          <span className="sr-only">Dismiss</span>
          <X className="h-5 w-5 text-amber-600 dark:text-amber-500" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
