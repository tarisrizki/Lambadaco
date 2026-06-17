import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { id } = await params;
    const { isFavorite } = await req.json();

    const generation = await db.generation.updateMany({
      where: {
        id,
        userId: session.user.id,
      },
      data: {
        isFavorite,
      },
    });

    if (generation.count === 0) {
      return new NextResponse("Not Found", { status: 404 });
    }

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("[HISTORY_PATCH]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { id } = await params;
    const generation = await db.generation.deleteMany({
      where: {
        id,
        userId: session.user.id,
      },
    });

    if (generation.count === 0) {
      return new NextResponse("Not Found", { status: 404 });
    }

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("[HISTORY_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
