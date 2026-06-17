import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { StatsCard } from "@/components/dashboard/stats-card";
import { GenerationItem } from "@/components/dashboard/generation-item";
import { Zap, FileText, Mail, MessageSquare, Tag, Crown } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Generation } from "@prisma/client";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      generations: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
  });

  if (!user) redirect("/login");

  // Get start of month
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const generationsThisMonth = await db.generation.count({
    where: {
      userId: user.id,
      createdAt: { gte: startOfMonth },
    },
  });

  const topType = await db.generation.groupBy({
    by: ["type"],
    where: { userId: user.id },
    _count: { type: true },
    orderBy: { _count: { type: "desc" } },
    take: 1,
  });
  const mostUsed = topType[0]?.type ?? "N/A";

  const tools = [
    { title: "Blog Post Writer", description: "Write full, SEO-optimized blog posts.", icon: FileText, type: "BLOG", color: "bg-blue-500/10 text-blue-600" },
    { title: "Email Copy", description: "Convert leads with engaging emails.", icon: Mail, type: "EMAIL", color: "bg-amber-500/10 text-amber-600" },
    { title: "Social Caption", description: "Catchy captions for Instagram & Twitter.", icon: MessageSquare, type: "CAPTION", color: "bg-purple-500/10 text-purple-600" },
    { title: "Product Description", description: "Highlight features and benefits.", icon: Tag, type: "PRODUCT", color: "bg-emerald-500/10 text-emerald-600" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Good {new Date().getHours() < 12 ? "morning" : "afternoon"}, {user.name?.split(" ")[0]}!</h1>
        <p className="text-muted-foreground mt-1">Here is what's happening with your content today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Credits Remaining"
          value={`${user.credits} / ${user.totalCredits}`}
          icon={Zap}
          description="Resets at the end of billing cycle"
        />
        <StatsCard
          title="Generations This Month"
          value={generationsThisMonth}
          icon={FileText}
          description="Total content pieces created"
        />
        <StatsCard
          title="Most Used Tool"
          value={mostUsed}
          icon={Tag}
          description="Based on your recent activity"
        />
        <StatsCard
          title="Current Plan"
          value={user.plan}
          icon={Crown}
          description={user.plan === "FREE" ? "Upgrade for more features" : "Active subscription"}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Quick Generate</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <Card key={tool.title} className="hover:border-primary/50 transition-colors">
                <CardHeader className="p-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${tool.color}`}>
                    <tool.icon className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-base">{tool.title}</CardTitle>
                  <CardDescription className="text-xs">{tool.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <Button asChild variant="secondary" className="w-full h-8 text-xs">
                    <Link href={`/generate?type=${tool.type.toLowerCase()}`}>
                      Generate &rarr;
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">Recent Generations</h2>
            <Button asChild variant="link" size="sm">
              <Link href="/history">View all</Link>
            </Button>
          </div>
          
          {user.generations.length === 0 ? (
            <Card className="flex flex-col items-center justify-center p-8 text-center bg-muted/50 border-dashed">
              <FileText className="h-10 w-10 text-muted-foreground mb-4" />
              <p className="text-sm font-medium text-foreground">No generations yet</p>
              <p className="text-xs text-muted-foreground mt-1 mb-4">Create your first piece of content to see it here.</p>
              <Button asChild>
                <Link href="/generate">Go to Generator</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid gap-3">
              {user.generations.map((gen: Generation) => (
                <GenerationItem
                  key={gen.id}
                  id={gen.id}
                  type={gen.type}
                  output={gen.output}
                  createdAt={gen.createdAt}
                  isFavorite={gen.isFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
