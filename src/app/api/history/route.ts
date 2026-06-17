import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const type = searchParams.get("type");
    const favorite = searchParams.get("favorite") === "true";
    const search = searchParams.get("search");

    const skip = (page - 1) * limit;

    const where: any = {
      userId: session.user.id,
    };

    if (type && type !== "ALL") {
      where.type = type;
    }

    if (favorite) {
      where.isFavorite = true;
    }

    if (search) {
      where.output = {
        contains: search,
        mode: "insensitive",
      };
    }

    const [items, total] = await Promise.all([
      db.generation.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      db.generation.count({ where }),
    ]);

    return NextResponse.json({
      items,
      total,
      page,
      hasMore: total > skip + items.length,
    });
  } catch (error) {
    console.error("[HISTORY_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
