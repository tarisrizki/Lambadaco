import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalUsers, freeUsers, proUsers, teamUsers, newUsersThisMonth,
      totalGenerations, generationsThisMonth,
      blogGen, emailGen, captionGen, productGen,
      activeSubscriptions
    ] = await Promise.all([
      db.user.count(),
      db.user.count({ where: { plan: "FREE" } }),
      db.user.count({ where: { plan: "PRO" } }),
      db.user.count({ where: { plan: "TEAM" } }),
      db.user.count({ where: { createdAt: { gte: startOfMonth } } }),
      
      db.generation.count(),
      db.generation.count({ where: { createdAt: { gte: startOfMonth } } }),
      
      db.generation.count({ where: { type: "BLOG" } }),
      db.generation.count({ where: { type: "EMAIL" } }),
      db.generation.count({ where: { type: "CAPTION" } }),
      db.generation.count({ where: { type: "PRODUCT" } }),

      db.subscription.count({ where: { status: "ACTIVE" } })
    ]);

    // Simple MRR calculation based on active subscriptions
    const mrr = (proUsers * 19) + (teamUsers * 49); // using basic pricing from plans

    return NextResponse.json({
      users: { total: totalUsers, free: freeUsers, pro: proUsers, team: teamUsers, newThisMonth: newUsersThisMonth },
      generations: { 
        total: totalGenerations, 
        thisMonth: generationsThisMonth, 
        byType: { BLOG: blogGen, EMAIL: emailGen, CAPTION: captionGen, PRODUCT: productGen } 
      },
      revenue: { mrr, totalSubscriptions: activeSubscriptions }
    });

  } catch (error) {
    console.error("[ADMIN_STATS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
