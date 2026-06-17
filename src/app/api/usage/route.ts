import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: {
        credits: true,
        totalCredits: true,
        plan: true,
      },
    });

    if (!user) {
      return new NextResponse("User not found", { status: 404 });
    }

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const generationsThisMonth = await db.generation.count({
      where: {
        userId: session.user.id,
        createdAt: {
          gte: startOfMonth,
        },
      },
    });

    return NextResponse.json({
      credits: user.credits,
      totalCredits: user.totalCredits,
      plan: user.plan,
      generationsThisMonth,
    });
  } catch (error) {
    console.error("[USAGE_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
