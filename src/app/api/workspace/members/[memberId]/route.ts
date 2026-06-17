import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      include: { workspaces: true },
    });

    if (!user || user.workspaces.length === 0) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const { memberId } = await params;
    const workspace = user.workspaces[0];

    await db.workspaceMember.delete({
      where: {
        id: memberId,
        workspaceId: workspace.id, // ensure they belong to this workspace
      },
    });

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("[WORKSPACE_MEMBER_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
