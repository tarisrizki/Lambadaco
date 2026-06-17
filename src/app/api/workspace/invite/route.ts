import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { email } = await req.json();

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      include: { workspaces: true },
    });

    if (!user || user.plan !== "TEAM") {
      return new NextResponse("Requires Team Plan", { status: 403 });
    }

    const workspace = user.workspaces[0];
    
    const memberCount = await db.workspaceMember.count({
      where: { workspaceId: workspace.id },
    });

    if (memberCount >= 5) {
      return new NextResponse("Workspace limit reached", { status: 400 });
    }

    const member = await db.workspaceMember.create({
      data: {
        workspaceId: workspace.id,
        email,
        role: "MEMBER",
      },
    });

    // Here you would integrate Resend to send an invite email.
    // e.g. await resend.emails.send({ ... })

    return NextResponse.json(member);
  } catch (error) {
    console.error("[WORKSPACE_INVITE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
