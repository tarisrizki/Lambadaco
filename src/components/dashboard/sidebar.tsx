"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUser } from "@/hooks/use-user";
import { useCredits } from "@/hooks/use-credits";
import { LayoutDashboard, Sparkles, History, Settings, CreditCard, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Generate Content", href: "/generate", icon: Sparkles, primary: true },
  { name: "History", href: "/history", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Billing", href: "/billing", icon: CreditCard },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, isLoading: isUserLoading, isPro } = useUser();
  const { credits, totalCredits, percentage, isLoading: isCreditsLoading } = useCredits();

  const isLoading = isUserLoading || isCreditsLoading;

  return (
    <div className="flex h-full flex-col overflow-y-auto border-r bg-muted/20">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="tracking-tight">Lambadaco</span>
        </Link>
      </div>

      <div className="flex-1 py-4">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive ? "bg-muted text-primary font-semibold" : "",
                  item.primary ? "text-primary hover:bg-primary/10 mt-2 mb-2 border border-primary/20" : ""
                )}
              >
                <item.icon className={cn("h-4 w-4", item.primary ? "text-primary" : "")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t bg-muted/10">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.image || ""} alt={user?.name || "User"} />
                <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-medium leading-none">{user?.name}</span>
                <span className="truncate text-xs text-muted-foreground mt-1">{user?.email}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium">
                <span>Credits</span>
                <span>{credits} / {totalCredits}</span>
              </div>
              <Progress 
                value={percentage} 
                className={cn(
                  "h-2",
                  percentage < 20 ? "[&>div]:bg-red-500" : percentage < 50 ? "[&>div]:bg-amber-500" : "[&>div]:bg-green-500"
                )} 
              />
            </div>

            {!isPro && (
              <Button asChild size="sm" className="w-full mt-2">
                <Link href="/billing">Upgrade to Pro</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
