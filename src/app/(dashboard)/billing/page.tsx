"use client";

import { useUser } from "@/hooks/use-user";
import { PLANS } from "@/lib/plans";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Loader2, Zap } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useEffect } from "react";

export default function BillingPage() {
  const { user, isPro, isLoading } = useUser();
  const [isCheckoutLoading, setIsCheckoutLoading] = useState<string | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("success")) {
      toast.success("Subscription upgraded successfully!");
    }
    if (searchParams.get("canceled")) {
      toast.error("Checkout was canceled.");
    }
  }, [searchParams]);

  const handleSubscribe = async (priceId: string, planName: string) => {
    try {
      setIsCheckoutLoading(planName);
      const res = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsCheckoutLoading(null);
    }
  };

  const handleManageBilling = async () => {
    try {
      setIsCheckoutLoading("manage");
      const res = await fetch("/api/stripe/create-portal", {
        method: "POST",
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsCheckoutLoading(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing & Subscription</h1>
        <p className="text-muted-foreground mt-1">
          Manage your subscription and billing details.
        </p>
      </div>

      {isPro && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Active Subscription
            </CardTitle>
            <CardDescription>
              You are currently on the {user?.plan} plan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              You have {user?.credits} credits remaining for this billing cycle.
            </p>
          </CardContent>
          <CardFooter>
            <Button onClick={handleManageBilling} disabled={isCheckoutLoading === "manage"}>
              {isCheckoutLoading === "manage" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Manage Subscription
            </Button>
          </CardFooter>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(PLANS).map(([key, plan]) => (
          <Card key={key} className={user?.plan === key ? "border-primary shadow-md" : ""}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                {plan.price === 0 ? "Free forever" : `Rp ${(plan.price).toLocaleString()} / month`}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-3xl font-bold">
                {plan.price === 0 ? "Free" : `Rp ${(plan.price / 1000).toFixed(0)}k`}
                <span className="text-sm font-normal text-muted-foreground">/mo</span>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              {user?.plan === key ? (
                <Button variant="outline" className="w-full" disabled>
                  Current Plan
                </Button>
              ) : plan.price === 0 ? (
                <Button variant="outline" className="w-full" disabled>
                  Free Default
                </Button>
              ) : (
                <Button
                  className="w-full"
                  onClick={() => handleSubscribe(plan.stripePriceId!, plan.name)}
                  disabled={isCheckoutLoading !== null}
                >
                  {isCheckoutLoading === plan.name && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Upgrade to {plan.name}
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
